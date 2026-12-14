from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user_id
from app.models.user import User
from app.models.activity import StudentProgress, StudentActivityLog

router = APIRouter()


class TrackActivityRequest(BaseModel):
    activity_type: str  # coding | resume | skill_gap | interview | learning | github | linkedin
    summary: str
    coding_solved_count: Optional[int] = None
    coding_score: Optional[int] = None
    ats_score: Optional[int] = None
    skill_match: Optional[int] = None
    github_score: Optional[int] = None
    linkedin_score: Optional[int] = None


@router.post("/track")
def track_student_activity(
    body: TrackActivityRequest,
    user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db),
):
    """Record a real student action and update their aggregated progress."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    now = datetime.now(timezone.utc)
    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user_id).first()
    if not progress:
        progress = StudentProgress(user_id=user_id, last_active_at=now)
        db.add(progress)

    t = body.activity_type
    if t == "coding":
        if body.coding_solved_count is not None:
            progress.coding_solved_count = max(progress.coding_solved_count or 0, body.coding_solved_count)
        else:
            progress.coding_solved_count = (progress.coding_solved_count or 0) + 1
        if body.coding_score is not None:
            progress.coding_score = max(progress.coding_score or 0, body.coding_score)
    elif t == "resume":
        progress.resume_analyzed = True
        if body.ats_score is not None:
            progress.latest_ats_score = body.ats_score
    elif t == "skill_gap":
        progress.skill_gap_analyzed = True
        if body.skill_match is not None:
            progress.latest_skill_match = body.skill_match
    elif t == "interview":
        progress.interview_sessions = (progress.interview_sessions or 0) + 1
    elif t == "learning":
        progress.learning_sessions = (progress.learning_sessions or 0) + 1
    elif t == "github":
        progress.github_analyzed = True
        if body.github_score is not None:
            progress.github_score = body.github_score
    elif t == "linkedin":
        progress.linkedin_analyzed = True
        if body.linkedin_score is not None:
            progress.linkedin_score = body.linkedin_score

    progress.last_active_at = now
    db.add(StudentActivityLog(
        user_id=user_id,
        activity_type=t,
        summary=body.summary[:500],
    ))
    db.commit()
    return {"status": "ok"}
