from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import html
import logging
import re
import requests
from app.core.gemini import safe_generate, parse_json_response

router = APIRouter()
logger = logging.getLogger("placementpal.linkedin")


class LinkedinAnalyzeRequest(BaseModel):
    query: str  # LinkedIn URL, handle/ID (e.g. mishab-kp), or full name
    target_role: Optional[str] = "Software Engineer"
    branch: Optional[str] = "CSE"
    current_headline: Optional[str] = ""
    current_about: Optional[str] = ""
    skills: List[str] = []


def _parse_linkedin_input(raw: str) -> dict:
    """Extract clean LinkedIn handle, profile URL, and human-readable name from URL, ID, or name."""
    cleaned = raw.strip()
    if not cleaned:
        raise HTTPException(status_code=400, detail="Please enter a LinkedIn ID, profile URL, or name.")

    url_match = re.search(r"linkedin\.com/in/([A-Za-z0-9\-_%]+)", cleaned, flags=re.IGNORECASE)
    if url_match:
        slug = url_match.group(1).strip("/")
        display = " ".join(part.capitalize() for part in re.split(r"[-_]+", slug) if part and not part.isdigit())
        return {
            "input_type": "url",
            "handle": slug,
            "display_name": display or slug,
            "profile_url": f"https://www.linkedin.com/in/{slug}",
        }

    # Looks like a LinkedIn slug/ID (e.g. "mishab-kp", "@mishab-kp", "in/mishab-kp")
    stripped = re.sub(r"^in/", "", cleaned.lstrip("@"), flags=re.IGNORECASE).strip("/")
    if re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9\-_]{1,99}", stripped) and ("-" in stripped or "_" in stripped or " " not in stripped):
        if " " not in cleaned and ("-" in stripped or "_" in stripped or stripped.islower()):
            display = " ".join(part.capitalize() for part in re.split(r"[-_]+", stripped) if part and not part.isdigit())
            return {
                "input_type": "id",
                "handle": stripped,
                "display_name": display or stripped,
                "profile_url": f"https://www.linkedin.com/in/{stripped}",
            }

    # Treated as a person's name
    slug_guess = re.sub(r"[^a-z0-9]+", "-", cleaned.lower()).strip("-")
    return {
        "input_type": "name",
        "handle": slug_guess or "profile",
        "display_name": cleaned,
        "profile_url": f"https://www.linkedin.com/search/results/people/?keywords={requests.utils.quote(cleaned)}",
    }


def _try_fetch_public_meta(profile_url: str) -> dict:
    """Best-effort fetch of public OpenGraph metadata (LinkedIn often returns 999 to servers)."""
    if "/search/results/" in profile_url:
        return {"fetched": False, "title": "", "description": ""}
    try:
        res = requests.get(
            profile_url,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; PlacementPalAudit/1.0)",
                "Accept-Language": "en-US,en;q=0.9",
            },
            timeout=5,
        )
        if res.status_code != 200:
            return {"fetched": False, "title": "", "description": ""}
        body = res.text
        title_m = re.search(r'<meta[^>]+property="og:title"[^>]+content="([^"]+)"', body, re.I)
        desc_m = re.search(r'<meta[^>]+property="og:description"[^>]+content="([^"]+)"', body, re.I)
        title = html.unescape(title_m.group(1).strip()) if title_m else ""
        desc = html.unescape(desc_m.group(1).strip()) if desc_m else ""
        if title or desc:
            return {"fetched": True, "title": title, "description": desc}
    except Exception as exc:
        logger.debug(f"Public LinkedIn meta skipped: {exc}")
    return {"fetched": False, "title": "", "description": ""}


@router.post("/analyze")
async def analyze_linkedin_profile(req: LinkedinAnalyzeRequest):
    """
    Analyzes a LinkedIn ID, profile URL, or name + optional profile details via Gemini AI
    and returns concrete, role-aligned optimization actions.
    """
    parsed = _parse_linkedin_input(req.query)
    public_meta = _try_fetch_public_meta(parsed["profile_url"])

    target_role = (req.target_role or "Software Engineer").strip()
    branch = (req.branch or "CSE").strip()
    skills_str = ", ".join(req.skills[:15]) if req.skills else "Not specified"
    headline_input = (req.current_headline or public_meta.get("title") or "").strip()
    about_input = (req.current_about or public_meta.get("description") or "").strip()

    prompt = f"""
You are a senior LinkedIn career strategist and tech recruiter for engineering graduates.
Analyze the following LinkedIn profile query and return a practical, specific optimization audit tailored to the user's target role.

Profile Query: {req.query}
Detected Identity: {parsed["display_name"]} (handle/slug: {parsed["handle"]}, type: {parsed["input_type"]})
Public Metadata Fetched: {"Yes -> Title: " + public_meta["title"] + " | Bio: " + public_meta["description"] if public_meta["fetched"] else "No (LinkedIn public auth-wall; evaluate based on provided details + handle/URL hygiene + target role benchmark)"}
Target Role: {target_role}
Academic Branch: {branch}
Current Headline Provided: {headline_input or "Not provided"}
Current About / Bio Provided: {about_input or "Not provided"}
Listed Skills: {skills_str}

Rules:
- Be concrete and realistic. If current headline or about was not provided, score those sections honestly lower (e.g., 35-55) and explain exactly what to write instead. Do NOT invent fake profile view counts or fake follower numbers.
- Keep every bullet concise, specific to "{target_role}" and "{parsed["display_name"]}", and immediately actionable.
- Headline options MUST be under 220 characters each and ready to copy-paste.
- Respond ONLY with valid JSON matching this exact schema (no markdown fences):
{{
  "display_name": "{parsed["display_name"]}",
  "handle": "{parsed["handle"]}",
  "profile_url": "{parsed["profile_url"]}",
  "target_role": "{target_role}",
  "data_source": "{"public_meta" if public_meta["fetched"] else "ai_audit"}",
  "readiness_score": 68,
  "grade": "Needs Optimization",
  "summary": "2-sentence honest diagnosis of the profile visibility and what fixing it unlocks.",
  "section_scores": {{
    "headline": 55,
    "keywords": 60,
    "about": 45,
    "featured": 50,
    "skills": 65
  }},
  "what_to_optimize": [
    {{
      "section": "Headline",
      "priority": "Critical",
      "issue": "Specific gap found or missing signal",
      "action": "Exact change to apply on LinkedIn"
    }}
  ],
  "headline_options": [
    {{
      "style": "Recruiter Search",
      "text": "Role | Core Stack | Proof/Achievement | Open to {target_role}"
    }},
    {{
      "style": "Project Builder",
      "text": "..."
    }},
    {{
      "style": "Concise Executive",
      "text": "..."
    }}
  ],
  "about_draft": "A crisp 2-3 short paragraph recruiter-ready About section tailored to {parsed["display_name"]} targeting {target_role}.",
  "keywords_to_add": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6"],
  "featured_ideas": [
    "Specific item 1 to pin in LinkedIn Featured section",
    "Specific item 2 to pin in LinkedIn Featured section",
    "Specific item 3 to pin in LinkedIn Featured section"
  ],
  "checklist": [
    {{ "id": "url", "task": "Claim clean custom URL linkedin.com/in/{parsed["handle"]}", "impact": "Quick Win" }},
    {{ "id": "headline", "task": "Update headline with searchable {target_role} keywords", "impact": "Critical" }},
    {{ "id": "about", "task": "Add quantified impact metrics in About section", "impact": "High" }},
    {{ "id": "featured", "task": "Pin 2 live projects or GitHub repos in Featured", "impact": "High" }},
    {{ "id": "skills", "task": "Reorder top 3 Skills to match {target_role} JDs", "impact": "Medium" }}
  ]
}}
"""

    try:
        raw = safe_generate(prompt)
        data = parse_json_response(raw)
        if not isinstance(data, dict) or "readiness_score" not in data:
            raise ValueError("Invalid JSON structure from Gemini")
        # Ensure identity fields remain consistent with parsed input
        data.setdefault("display_name", parsed["display_name"])
        data.setdefault("handle", parsed["handle"])
        data.setdefault("profile_url", parsed["profile_url"])
        data.setdefault("target_role", target_role)
        data["data_source"] = "public_meta" if public_meta["fetched"] else "ai_audit"
        return data
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("LinkedIn AI analysis failed")
        raise HTTPException(status_code=500, detail=f"LinkedIn analysis failed: {str(exc)}")
