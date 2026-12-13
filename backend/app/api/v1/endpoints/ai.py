from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import json
from app.core.gemini import safe_generate, parse_json_response

router = APIRouter()


class Message(BaseModel):
    role: str      # "user" or "model"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: List[Message] = []
    context: Optional[str] = "interview"  # "interview", "resume", "career", "learning"
    branch: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    suggestions: List[str] = []


@router.post("/chat", response_model=ChatResponse)
async def ai_chat(req: ChatRequest):
    """
    General AI chat — Interview coach, Resume advisor, Career guide, Learning tutor.
    Context: "interview" | "resume" | "career" | "learning"
    """
    branch_label = f"{req.branch} engineering" if req.branch else "engineering"
    system_prompts = {
        "interview": (
            "You are an expert technical interview coach for Indian engineering students. "
            "Help them practice DSA, system design, and behavioral questions. "
            "Give concise, constructive feedback (under 150 words). Use examples where helpful."
        ),
        "resume": (
            "You are a professional resume reviewer specializing in Indian tech placements. "
            "Give specific, actionable feedback to improve ATS score and readability. "
            "Be concise (under 150 words)."
        ),
        "career": (
            "You are a career guidance counselor for Indian CS students. "
            "Give practical advice about placements, skill-building, and career growth. "
            "Be encouraging and specific (under 150 words)."
        ),
        "learning": (
            f"You are a clear, practical AI Learning Assistant for Indian {branch_label} students. "
            "Answer the student's exact question directly—explain the core concept simply, give key bullet points, "
            "and include a concise real-world, code, or design example when helpful. "
            "Keep the answer structured and easy to read (under 220 words) with no generic filler, no markdown # headings, and no LaTeX $ symbols."
        ),
    }

    system = system_prompts.get(req.context, system_prompts["interview"])

    # Build conversation with last 5 history messages only (save tokens)
    history_text = ""
    for msg in req.history[-5:]:
        prefix = "User" if msg.role == "user" else "Assistant"
        history_text += f"{prefix}: {msg.content}\n"

    full_prompt = f"{system}\n\n{history_text}User: {req.message}\nAssistant:"

    try:
        reply_text = safe_generate(full_prompt)

        context_suggestions = {
            "interview": [
                "Explain the time complexity",
                "Show me a better approach",
                "Give me a similar problem to practice",
            ],
            "resume": [
                "How do I improve my skills section?",
                "What keywords am I missing?",
                "How can I quantify my achievements?",
            ],
            "career": [
                "What companies should I target?",
                "How do I prepare for campus placements?",
                "What skills are in demand now?",
            ],
            "learning": [
                "Explain with a simple analogy",
                "Show a practical example",
                "How is this tested in placements?",
            ],
        }

        suggestions = context_suggestions.get(req.context, [])
        return ChatResponse(reply=reply_text, suggestions=suggestions)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")


class CodeTestCaseInput(BaseModel):
    id: int
    input: str
    expected_output: str


class EvaluateCodeRequest(BaseModel):
    language: str
    code: str
    function_name: str
    test_cases: List[CodeTestCaseInput] = []
    custom_input: Optional[str] = None


@router.post("/evaluate-code")
async def evaluate_code(req: EvaluateCodeRequest):
    """
    Evaluates C++, Java, or Python code against test cases or a custom input.
    Strictly checks syntax/compilation and traces the exact user code without assuming correctness.
    """
    if not req.code.strip():
        return {
            "compilation_error": "Code is empty. Write a valid implementation first.",
            "results": [
                {
                    "test_case_id": tc.id,
                    "actual_output": "Compilation Error",
                    "passed": False,
                    "error": "Code is empty.",
                }
                for tc in req.test_cases
            ],
            "custom_output": "Compilation Error",
            "console_output": "Error: Empty code submitted.",
        }

    lang_label = req.language.upper()

    if req.custom_input is not None:
        prompt = f"""
You are a strict {lang_label} compiler and runtime evaluator.
Evaluate the EXACT user code below on the given custom input arguments.

Target function/method name: {req.function_name}
Custom input arguments: {req.custom_input}

User {lang_label} code:
```
{req.code[:4000]}
```

Rules:
1. Check for syntax/compilation errors first (missing semicolons, invalid types, syntax errors, missing `{req.function_name}`). If compilation fails, set "compilation_error" to the exact compiler error and "output" to "Compilation Error".
2. Otherwise, trace the EXACT code provided (do NOT assume it is correct; if it is starter/stub code returning 0, false, {{}}, or empty, return that exact stub output). For void in-place C++/Java methods, report the resulting modified first array/string argument.
3. Respond ONLY with valid JSON (no markdown fences):
{{
  "compilation_error": null,
  "output": "the exact serialized return value or modified in-place argument",
  "error": null,
  "console_output": "any stdout/stderr or empty string"
}}
"""
    else:
        cases_json = json.dumps([tc.model_dump() for tc in req.test_cases])
        prompt = f"""
You are a strict {lang_label} compiler and unit-test judge.
Evaluate the EXACT user code below against EVERY test case.

Target function/method name: {req.function_name}
Test cases: {cases_json}

User {lang_label} code:
```
{req.code[:4000]}
```

Rules:
1. Check for syntax/compilation errors first (missing semicolons, mismatched braces, invalid syntax, wrong signature, missing `{req.function_name}`). If compilation fails, set "compilation_error" to the exact error message and mark EVERY test case "passed": false with "actual_output": "Compilation Error".
2. If it compiles, strictly trace the EXACT user code on each test case's input. NEVER assume the code is right! If it is stub/starter code (e.g. returning {{}}, 0, false, new int[0], pass) or has a logic bug, output what the user's code ACTUALLY returns and set "passed": false when it does not match "expected_output".
3. For void in-place C++/Java methods (like reverseString, moveZeroes, merge), check the mutated first argument after the method returns.
4. Respond ONLY with valid JSON (no markdown fences):
{{
  "compilation_error": null,
  "results": [
    {{
      "test_case_id": 1,
      "actual_output": "exact output produced by user code",
      "passed": false,
      "error": null
    }}
  ],
  "console_output": "any stdout or compiler summary"
}}
"""

    try:
        raw = safe_generate(prompt)
        return parse_json_response(raw)
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Evaluator returned invalid JSON. Please retry.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Code Evaluation Error: {str(e)}")
