from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from core.config import settings
from routers.auth import router as auth_router
from routers.resume import router as resume_router
from routers.interview import router as interview_router
from routers.jobs import router as jobs_router
from routers.dashboard import router as dashboard_router
from routers.settings import router as settings_router
import logging

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("careerai.main")

app = FastAPI(
    title=settings.APP_NAME,
    description="CareerAI - Gen AI Resume Builder, Interview Prep, and Job Search Platform API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global unhandled error on {request.url.path}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please try again later."}
    )

# Register Routers
app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(interview_router)
app.include_router(jobs_router)
app.include_router(dashboard_router)
app.include_router(settings_router)

@app.get("/")
async def root():
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "environment": settings.ENVIRONMENT
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=settings.PORT, reload=True)
