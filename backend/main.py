"""
Faraz Nexus — FastAPI Backend
Author: AIVONEX AI
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.routers import chat, student, career, health, legal, jobs, portfolio, business

# ─── App Setup ─────────────────────────────────────────────────────────────
app = FastAPI(
    title="Faraz Nexus API",
    description="AI Super Platform — Student | Career | Health | Legal | Jobs | Portfolio | Business",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# ─── CORS ──────────────────────────────────────────────────────────────────
origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Ensure uploads folder exists ──────────────────────────────────────────
os.makedirs("uploads", exist_ok=True)

# ─── Routers ───────────────────────────────────────────────────────────────
app.include_router(chat.router,      prefix="/api/chat",      tags=["AI Chat"])
app.include_router(student.router,   prefix="/api/student",   tags=["Student Hub"])
app.include_router(career.router,    prefix="/api/career",    tags=["Career & CV"])
app.include_router(health.router,    prefix="/api/health",    tags=["Health Assistant"])
app.include_router(legal.router,     prefix="/api/legal",     tags=["Legal Advisor"])
app.include_router(jobs.router,      prefix="/api/jobs",      tags=["Job Search"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["Portfolio Builder"])
app.include_router(business.router,  prefix="/api/business",  tags=["Business Intelligence"])


@app.get("/")
def root():
    return {
        "name": "Faraz Nexus API",
        "status": "running",
        "version": "1.0.0",
        "docs": "/api/docs",
        "modules": ["chat","student","career","health","legal","jobs","portfolio","business"]
    }


@app.get("/api/health-check")
def health_check():
    return {"status": "ok", "message": "Faraz Nexus backend is running"}
