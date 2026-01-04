from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from contextlib import asynccontextmanager

from app.api import auth, trainees, workouts, nutrition, measurements, insights, reports
from app.core.config import settings
from app.db.database import init_db
from app.middleware.rate_limit import RateLimitMiddleware
from app.middleware.security_headers import SecurityHeadersMiddleware

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    yield
    # Shutdown
    pass

app = FastAPI(
    title="Fitoro API",
    description="Fitness coaching platform backend",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
)

app.add_middleware(SecurityHeadersMiddleware)

app.add_middleware(RateLimitMiddleware, requests_per_minute=60, burst_size=10)

if not settings.DEBUG:
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=settings.ALLOWED_HOSTS
    )

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH"],  # Explicit methods instead of wildcard
    allow_headers=["Authorization", "Content-Type"],  # Explicit headers instead of wildcard
    max_age=3600,  # Cache preflight requests for 1 hour
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(trainees.router, prefix="/api/trainees", tags=["trainees"])
app.include_router(workouts.router, prefix="/api", tags=["workouts"])
app.include_router(nutrition.router, prefix="/api", tags=["nutrition"])
app.include_router(measurements.router, prefix="/api", tags=["measurements"])
app.include_router(insights.router, prefix="/api/insights", tags=["insights"])
app.include_router(reports.router, prefix="/api/reports", tags=["reports"])

@app.get("/")
async def root():
    return {"message": "Fitoro API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
