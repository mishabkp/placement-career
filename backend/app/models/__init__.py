# models/__init__.py — import all models here so SQLAlchemy discovers them
from app.models.user import User
from app.models.activity import StudentProgress, StudentActivityLog

__all__ = ["User", "StudentProgress", "StudentActivityLog"]
