from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.core.gemini import safe_generate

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
