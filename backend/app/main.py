"""
IntelliEstate — FastAPI Application Entry Point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.core.config import settings

# Import all models so SQLAlchemy creates tables
from app.models import user, location, property, predictions  # noqa

from app.api import auth, properties, predictions as pred_router, analytics, admin

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="AI-powered Real Estate Decision Support Platform",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(properties.router)
app.include_router(pred_router.router)
app.include_router(analytics.router)
app.include_router(admin.router)


@app.get("/")
def root():
    return {"message": "IntelliEstate API is running 🏠", "version": "1.0.0", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "healthy"}
