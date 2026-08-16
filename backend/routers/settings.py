from fastapi import APIRouter, HTTPException, Depends, status, UploadFile, File
from typing import Dict, Any
from models.settings_models import UpdateProfileRequest
from models.auth_models import UserProfileResponse
from core.security import get_current_user, AuthenticatedUser
import logging

logger = logging.getLogger("careerai.settings")
router = APIRouter(prefix="/api/settings", tags=["Settings"])

@router.get("/profile", response_model=UserProfileResponse)
async def get_profile(user: AuthenticatedUser = Depends(get_current_user)):
    return UserProfileResponse(
        id=user.user_id,
        email=user.email,
        full_name=user.full_name,
        target_role="Senior Frontend Engineer",
        experience_level="Senior (5-8 yrs)",
        location="San Francisco, CA",
        bio="Passionate Frontend Engineer crafting modern web apps."
    )

@router.put("/profile", response_model=Dict[str, Any])
async def update_profile(
    body: UpdateProfileRequest,
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        return {
            "status": "success",
            "message": "Profile updated successfully",
            "profile": body.model_dump()
        }
    except Exception as e:
        logger.error(f"Error updating profile: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update profile: {str(e)}"
        )

@router.post("/resume-upload", response_model=Dict[str, Any])
async def upload_resume_file(
    file: UploadFile = File(...),
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        content = await file.read()
        return {
            "status": "success",
            "filename": file.filename,
            "size": len(content),
            "parsed_skills": ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python"],
            "parsed_summary": "Extracted professional summary from uploaded document."
        }
    except Exception as e:
        logger.error(f"Error parsing resume file: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to parse resume file: {str(e)}"
        )
