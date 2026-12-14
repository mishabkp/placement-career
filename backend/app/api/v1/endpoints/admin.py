from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user_id
from app.models.user import User
from app.models.activity import StudentProgress, StudentActivityLog

router = APIRouter()


def require_faculty(
    user_id: int = Depends(get_current_user_id),
    db: Session = Depends(get_db),
) -> User:
    """Allow only authenticated users with role == 'faculty'."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "faculty":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Faculty/Admin access required.",
        )
    return user


def _as_utc(dt: datetime | None) -> datetime | None:
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


@router.get("/dashboard")
def get_admin_dashboard(
    _admin: User = Depends(require_faculty),
    db: Session = Depends(get_db),
):
    """Return real DB metrics and student progress for all registered students."""
    students = (
        db.query(User)
        .filter(User.role == "student")
        .order_by(User.last_login_at.desc().nullslast(), User.created_at.desc())
        .all()
    )
    progress_rows = db.query(StudentProgress).all()
    progress_by_user = {p.user_id: p for p in progress_rows}

    now = datetime.now(timezone.utc)
    seven_days_ago = now - timedelta(days=7)

    logged_in_count = 0
    active_last_7_days = 0
    total_coding_solved = 0
    total_resumes_analyzed = 0
    total_skill_gaps_analyzed = 0
    total_interviews_done = 0

    student_items = []
    for s in students:
        p = progress_by_user.get(s.id)
        login_count = s.login_count or 0
        last_login = _as_utc(s.last_login_at)
        last_active = _as_utc(p.last_active_at) if p else last_login

        if login_count > 0:
            logged_in_count += 1
        if last_active and last_active >= seven_days_ago:
            active_last_7_days += 1

        coding_solved = p.coding_solved_count if p else 0
        coding_score = p.coding_score if p else 0
        resume_analyzed = bool(p.resume_analyzed) if p else False
        ats_score = p.latest_ats_score if p else None
        skill_gap_analyzed = bool(p.skill_gap_analyzed) if p else False
        skill_match = p.latest_skill_match if p else None
        interviews = p.interview_sessions if p else 0
        learning = p.learning_sessions if p else 0
        github_analyzed = bool(p.github_analyzed) if p else False
        github_score = p.github_score if p else None
        linkedin_analyzed = bool(p.linkedin_analyzed) if p else False
        linkedin_score = p.linkedin_score if p else None

        total_coding_solved += coding_solved
        if resume_analyzed:
            total_resumes_analyzed += 1
        if skill_gap_analyzed:
            total_skill_gaps_analyzed += 1
        total_interviews_done += interviews

        skills_list = [sk.strip() for sk in (s.skills or "").split(",") if sk.strip()]

        student_items.append({
            "id": s.id,
            "name": s.name,
            "email": s.email,
            "college": s.college or "",
            "branch": s.branch or "CSE",
            "target_role": s.target_role or "Software Engineer",
            "skills": skills_list,
            "login_count": login_count,
            "last_login_at": last_login.isoformat() if last_login else None,
            "last_active_at": last_active.isoformat() if last_active else None,
            "created_at": _as_utc(s.created_at).isoformat() if s.created_at else None,
            "coding_solved_count": coding_solved,
            "coding_score": coding_score,
            "resume_analyzed": resume_analyzed,
            "latest_ats_score": ats_score,
            "skill_gap_analyzed": skill_gap_analyzed,
            "latest_skill_match": skill_match,
            "interview_sessions": interviews,
            "learning_sessions": learning,
            "github_analyzed": github_analyzed,
            "github_score": github_score,
            "linkedin_analyzed": linkedin_analyzed,
            "linkedin_score": linkedin_score,
        })

    return {
        "summary": {
            "total_registered_students": len(students),
            "logged_in_students": logged_in_count,
            "active_last_7_days": active_last_7_days,
            "total_coding_solved": total_coding_solved,
            "total_resumes_analyzed": total_resumes_analyzed,
            "total_skill_gaps_analyzed": total_skill_gaps_analyzed,
            "total_interviews_done": total_interviews_done,
        },
        "students": student_items,
    }


@router.get("/students/{student_id}/activity")
def get_student_activity(
    student_id: int,
    _admin: User = Depends(require_faculty),
    db: Session = Depends(get_db),
):
    """Return chronological real activity log for a single student."""
    student = db.query(User).filter(User.id == student_id, User.role == "student").first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")

    logs = (
        db.query(StudentActivityLog)
        .filter(StudentActivityLog.user_id == student_id)
        .order_by(StudentActivityLog.created_at.desc(), StudentActivityLog.id.desc())
        .limit(50)
        .all()
    )

    return {
        "student_id": student.id,
        "name": student.name,
        "email": student.email,
        "logs": [
            {
                "id": log.id,
                "activity_type": log.activity_type,
                "summary": log.summary,
                "created_at": _as_utc(log.created_at).isoformat() if log.created_at else None,
            }
            for log in logs
        ],
    }
