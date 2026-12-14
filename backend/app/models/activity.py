from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey, Text
from sqlalchemy.sql import func
from app.core.database import Base


class StudentProgress(Base):
    """
    Aggregated real-time work & progress metrics per student (1-to-1 with users.id).
    """
    __tablename__ = "student_progress"

    id                 = Column(Integer, primary_key=True, index=True)
    user_id            = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, index=True, nullable=False)

    # Coding practice
    coding_solved_count = Column(Integer, default=0, nullable=False)
    coding_score        = Column(Integer, default=0, nullable=False)

    # Resume analyzer
    resume_analyzed     = Column(Boolean, default=False, nullable=False)
    latest_ats_score    = Column(Integer, nullable=True)

    # Skill gap analyzer
    skill_gap_analyzed  = Column(Boolean, default=False, nullable=False)
    latest_skill_match  = Column(Integer, nullable=True)

    # AI Interview & Learning
    interview_sessions  = Column(Integer, default=0, nullable=False)
    learning_sessions   = Column(Integer, default=0, nullable=False)

    # GitHub & LinkedIn analyzers
    github_analyzed     = Column(Boolean, default=False, nullable=False)
    github_score        = Column(Integer, nullable=True)
    linkedin_analyzed   = Column(Boolean, default=False, nullable=False)
    linkedin_score      = Column(Integer, nullable=True)

    last_active_at      = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class StudentActivityLog(Base):
    """
    Chronological log of real actions performed by a student.
    """
    __tablename__ = "student_activity_logs"

    id            = Column(Integer, primary_key=True, index=True)
    user_id       = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    activity_type = Column(String(50), index=True, nullable=False)  # login, coding, resume, skill_gap, interview, learning, github, linkedin
    summary       = Column(Text, nullable=False)
    created_at    = Column(DateTime(timezone=True), server_default=func.now(), index=True)
