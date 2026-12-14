from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text
from app.core.config import settings
from app.api.v1.router import api_router
from app.core.database import engine, Base
import app.models  # noqa: F401 — ensures all models are registered with Base

# ── Create all DB tables on startup & ensure new columns exist ───────────────
try:
    Base.metadata.create_all(bind=engine)
    inspector = inspect(engine)
    if "users" in inspector.get_table_names():
        existing_cols = {c["name"] for c in inspector.get_columns("users")}
        with engine.begin() as conn:
            if "last_login_at" not in existing_cols:
                conn.execute(text("ALTER TABLE users ADD COLUMN last_login_at DATETIME"))
            if "login_count" not in existing_cols:
                conn.execute(text("ALTER TABLE users ADD COLUMN login_count INTEGER NOT NULL DEFAULT 0"))
except Exception as _db_err:
    import logging as _log
    _log.getLogger("placementpal").warning(
        f"DB table creation skipped on startup: {_db_err}. "
        "Server will still start — DB errors will surface per-request."
    )

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for AI-powered Career, Resume, and Placement Platform",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS Setup — allow localhost dev and any deployed https frontend (Vercel, Netlify, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_origin_regex=r"https://.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root Endpoint
@app.get("/")
async def root():
    return {
        "message": f"Welcome to {settings.PROJECT_NAME} API",
        "documentation": "/docs",
        "version": settings.VERSION
    }

# Include API Routers
app.include_router(api_router, prefix=settings.API_V1_STR)

