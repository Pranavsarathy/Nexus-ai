from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi import Request
import logging
import traceback

from .core.database import engine, Base, SessionLocal
from .routers.auth import router as auth_router
from .routers.chat import router as chat_router
from .routers.agent import router as agent_router
from .models.user import User, UserRole
from .core.security import get_password_hash

logger = logging.getLogger(__name__)

# Create all database tables on startup
Base.metadata.create_all(bind=engine)

def seed_guest_user():
    """Ensure a guest demo account always exists."""
    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == "guest@nexus-ai.com").first()
        if not existing:
            guest = User(
                email="guest@nexus-ai.com",
                hashed_password=get_password_hash("guest123"),
                full_name="Guest User",
                role=UserRole.USER,
                is_active=True,
                is_verified=True,
            )
            db.add(guest)
            db.commit()
            logger.info("Guest user seeded successfully.")
    finally:
        db.close()

seed_guest_user()

app = FastAPI(
    title="NEXUS-AI API",
    description="Autonomous Multimodal Intelligence Platform",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error at {request.url.path}: {exc}")
    logger.debug(traceback.format_exc())
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_SERVER_ERROR",
                "message": "An unexpected error occurred."
            }
        }
    )

@app.get("/")
def root():
    return {"message": "NEXUS-AI API is running. Visit /docs for documentation."}

@app.get("/api/health", tags=["System"])
def health():
    return {"status": "ok", "service": "NEXUS-AI"}

@app.get("/api/ready", tags=["System"])
def ready():
    return {"status": "ready"}

# Mount routers
app.include_router(auth_router, prefix="/api")
app.include_router(chat_router, prefix="/api")
app.include_router(agent_router, prefix="/api")
