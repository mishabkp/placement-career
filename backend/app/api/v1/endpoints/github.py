from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import html
import json
import logging
import re
import time
import requests
from app.core.config import settings
from app.core.gemini import safe_generate, parse_json_response

router = APIRouter()
logger = logging.getLogger("placementpal.github")

_CACHE_TTL_SECONDS = 600
_ANALYSIS_CACHE: dict[str, tuple[float, dict]] = {}


class GithubRequest(BaseModel):
    username: str


def _normalize_username(raw: str) -> str:
    """Accept '@user', 'user', or 'https://github.com/user' and validate."""
    cleaned = raw.strip()
    cleaned = re.sub(r"^https?://(?:www\.)?github\.com/", "", cleaned, flags=re.IGNORECASE)
    cleaned = cleaned.strip("/").lstrip("@").split("/")[0].split("?")[0]
    if not re.fullmatch(r"[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?", cleaned):
        raise HTTPException(status_code=400, detail="Invalid GitHub username.")
    return cleaned


def _parse_compact_count(text: str) -> int:
    """Convert GitHub compact counters like '1.2k' or '335k' to an integer."""
    val = text.strip().lower().replace(",", "")
    if not val:
        return 0
    try:
        if val.endswith("k"):
            return int(float(val[:-1]) * 1_000)
        if val.endswith("m"):
            return int(float(val[:-1]) * 1_000_000)
        return int(float(val))
    except ValueError:
        return 0


def _github_api_headers(include_token: bool = True) -> dict[str, str]:
    headers = {
        "Accept": "application/vnd.github.v3+json",
        "User-Agent": "PlacementPal-AI-Backend",
    }
    if include_token and settings.GITHUB_TOKEN.strip():
        headers["Authorization"] = f"Bearer {settings.GITHUB_TOKEN.strip()}"
    return headers


def _fetch_github_via_api(username: str) -> tuple[dict, list[dict]]:
    """Fetch user & repos via api.github.com; retries unauthenticated if token is invalid."""
    use_token = bool(settings.GITHUB_TOKEN.strip())
    user_res = requests.get(
        f"https://api.github.com/users/{username}",
        headers=_github_api_headers(include_token=use_token),
        timeout=10,
    )
    if user_res.status_code == 401 and use_token:
        logger.warning("Configured GITHUB_TOKEN returned 401; retrying unauthenticated.")
        use_token = False
        user_res = requests.get(
            f"https://api.github.com/users/{username}",
            headers=_github_api_headers(include_token=False),
            timeout=10,
        )

    if user_res.status_code == 404:
        raise HTTPException(status_code=404, detail=f"GitHub user '{username}' not found.")
    if user_res.status_code in (403, 429):
        raise PermissionError(f"GitHub API rate-limited ({user_res.status_code})")
    if user_res.status_code != 200:
        logger.warning(f"GitHub API user lookup failed: status={user_res.status_code} body={user_res.text[:200]}")
        raise RuntimeError(f"GitHub API returned {user_res.status_code}")

    user = user_res.json()
    repos_res = requests.get(
        f"https://api.github.com/users/{username}/repos?sort=updated&per_page=10",
        headers=_github_api_headers(include_token=use_token),
        timeout=10,
    )
    repos = repos_res.json() if repos_res.status_code == 200 else []
    return user, repos


def _fetch_github_html_fallback(username: str) -> tuple[dict, list[dict]]:
    """Fallback when api.github.com is rate-limited on shared hosting IPs."""
    headers = {"User-Agent": "PlacementPal-AI-Backend"}
    prof_res = requests.get(f"https://github.com/{username}", headers=headers, timeout=10)
    if prof_res.status_code == 404:
        raise HTTPException(status_code=404, detail=f"GitHub user '{username}' not found.")
    if prof_res.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=f"GitHub temporarily unavailable (status {prof_res.status_code}). Please try again.",
        )

    prof_html = prof_res.text
    repos_res = requests.get(f"https://github.com/{username}?tab=repositories", headers=headers, timeout=10)
    repos_html = repos_res.text if repos_res.status_code == 200 else ""

    name_match = re.search(r'p-name vcard-fullname[^>]*>\s*([^<]+?)\s*<', prof_html)
    bio_match = re.search(r'p-note user-profile-bio[^>]*>.*?<div>(.*?)</div>', prof_html, re.S)
    avatar_match = re.search(r'property="og:image"\s+content="([^"]+)"', prof_html)
    followers_match = re.search(r'tab=followers[^>]*>.*?<span[^>]*>([^<]+)</span>', prof_html, re.S)
    following_match = re.search(r'tab=following[^>]*>.*?<span[^>]*>([^<]+)</span>', prof_html, re.S)
    repo_count_match = re.search(r'Repositories\s*<span[^>]*class="Counter[^"]*"[^>]*>([^<]+)<', prof_html, re.S)

    bio_text = re.sub(r"<[^>]+>", "", bio_match.group(1)).strip() if bio_match else None
    user = {
        "login": username,
        "name": html.unescape(name_match.group(1).strip()) if name_match else None,
        "bio": html.unescape(bio_text) if bio_text else None,
        "public_repos": _parse_compact_count(repo_count_match.group(1)) if repo_count_match else 0,
        "followers": _parse_compact_count(followers_match.group(1)) if followers_match else 0,
        "following": _parse_compact_count(following_match.group(1)) if following_match else 0,
        "avatar_url": avatar_match.group(1) if avatar_match else f"https://github.com/{username}.png",
        "html_url": f"https://github.com/{username}",
    }

    repos: list[dict] = []
    for block in re.findall(r'<li[^>]*itemprop="owns"[^>]*>(.*?)</li>', repos_html, re.S)[:10]:
        repo_name_m = re.search(r'itemprop="name codeRepository"[^>]*>\s*([^\s<]+)', block)
        if not repo_name_m:
            continue
        lang_m = re.search(r'itemprop="programmingLanguage"[^>]*>([^<]+)<', block)
        desc_m = re.search(r'itemprop="description"[^>]*>\s*(.*?)\s*</p>', block, re.S)
        stars_m = re.search(r'href="/[^/]+/[^/]+/stargazers"[^>]*>.*?(\d[\d,kKmM.]*)\s*</a>', block, re.S)
        is_fork = "Forked from" in block
        desc_clean = html.unescape(re.sub(r"<[^>]+>", "", desc_m.group(1)).strip()) if desc_m else ""
        repos.append({
            "name": repo_name_m.group(1).strip(),
            "language": lang_m.group(1).strip() if lang_m else None,
            "stargazers_count": _parse_compact_count(stars_m.group(1)) if stars_m else 0,
            "description": desc_clean,
            "fork": is_fork,
        })

    if not user["public_repos"] and repos:
        user["public_repos"] = len(repos)

    return user, repos


@router.post("/analyze")
async def analyze_github(req: GithubRequest):
    """
    Fetches GitHub public profile data (via REST API with optional GITHUB_TOKEN,
    or public HTML fallback if API is rate-limited), then runs AI analysis via Gemini.
    """
    username = _normalize_username(req.username)
    cache_key = username.lower()

    cached = _ANALYSIS_CACHE.get(cache_key)
    if cached and (time.time() - cached[0]) < _CACHE_TTL_SECONDS:
        return cached[1]

    # --- Fetch GitHub user & repos ---
    try:
        user, repos = _fetch_github_via_api(username)
    except HTTPException:
        raise
    except PermissionError as rate_err:
        logger.warning(f"{rate_err}; switching to public GitHub HTML fallback for {username}.")
        try:
            user, repos = _fetch_github_html_fallback(username)
        except HTTPException:
            raise
        except requests.RequestException as e:
            raise HTTPException(status_code=503, detail=f"GitHub unreachable: {str(e)}")
    except requests.RequestException as e:
        raise HTTPException(status_code=503, detail=f"GitHub API unreachable: {str(e)}")
    except RuntimeError as e:
        logger.warning(f"GitHub API error ({e}); trying HTML fallback for {username}.")
        try:
            user, repos = _fetch_github_html_fallback(username)
        except HTTPException:
            raise
        except requests.RequestException as req_err:
            raise HTTPException(status_code=503, detail=f"GitHub API unreachable: {str(req_err)}")

    # Filter own repos (not forks) and build summary
    own_repos = [r for r in repos if not r.get("fork")]
    repo_summary = [
        {
            "name": r["name"],
            "language": r.get("language"),
            "stars": r.get("stargazers_count", 0),
            "description": r.get("description") or "",
        }
        for r in own_repos[:6]
    ]

    # Language frequency
    languages = [r["language"] for r in own_repos if r.get("language")]
    lang_freq: dict[str, int] = {}
    for lang in languages:
        lang_freq[lang] = lang_freq.get(lang, 0) + 1
    top_languages = sorted(lang_freq, key=lang_freq.get, reverse=True)[:4]

    # --- Gemini Analysis ---
    prompt = f"""
You are a technical recruiter evaluating a CS student's GitHub profile for campus placements.

Profile:
- Username: {user.get("login")}
- Name: {user.get("name") or "N/A"}
- Bio: {user.get("bio") or "N/A"}
- Public Repos: {user.get("public_repos", 0)}
- Followers: {user.get("followers", 0)}
- Top Languages: {', '.join(top_languages) if top_languages else 'None'}
- Notable Repos: {json.dumps(repo_summary)}

Respond ONLY with valid JSON (no markdown fences):
{{
  "profile_score": 72,
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "improvements": ["improvement 1", "improvement 2", "improvement 3"],
  "primary_languages": ["Language1", "Language2"],
  "placement_readiness": "A 1-sentence verdict for campus placement",
  "recommended_actions": ["Action 1", "Action 2", "Action 3"]
}}
"""
    try:
        raw = safe_generate(prompt)
        analysis = parse_json_response(raw)
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="AI returned invalid JSON. Please retry.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")

    result = {
        "username": username,
        "github_data": {
            "name": user.get("name"),
            "bio": user.get("bio"),
            "public_repos": user.get("public_repos", 0),
            "followers": user.get("followers", 0),
            "following": user.get("following", 0),
            "avatar_url": user.get("avatar_url") or "",
            "html_url": user.get("html_url") or f"https://github.com/{username}",
            "top_languages": top_languages,
            "total_stars": sum(r["stars"] for r in repo_summary),
        },
        "ai_analysis": analysis,
    }

    if len(_ANALYSIS_CACHE) >= 128:
        _ANALYSIS_CACHE.clear()
    _ANALYSIS_CACHE[cache_key] = (time.time(), result)

    return result
