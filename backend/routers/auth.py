from fastapi import APIRouter, HTTPException, Depends, status
from typing import Dict, Any
from models.auth_models import UserLoginRequest, UserSignupRequest, UserProfileResponse
from core.security import get_current_user, AuthenticatedUser
import logging

logger = logging.getLogger("careerai.auth")
router = APIRouter(prefix="/api/auth", tags=["Auth"])

from services.db_service import db_service

@router.post("/signup", response_model=Dict[str, Any])
async def signup(body: UserSignupRequest):
    try:
        result = await db_service.signup(body.email, body.full_name, body.password or "password123")
        return result
    except Exception as e:
        logger.error(f"Signup error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Registration failed: {str(e)}"
        )

@router.post("/login", response_model=Dict[str, Any])
async def login(body: UserLoginRequest):
    try:
        result = await db_service.login(body.email, body.password or "password123")
        return result
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid credentials: {str(e)}"
        )

@router.get("/me", response_model=UserProfileResponse)
async def get_current_user_profile(user: AuthenticatedUser = Depends(get_current_user)):
    return UserProfileResponse(
        id=user.user_id,
        email=user.email,
        full_name=user.full_name,
        target_role="Senior Frontend Engineer",
        experience_level="Senior (5-8 yrs)",
        location="San Francisco, CA",
        bio="Passionate Frontend Engineer crafting web apps.",
        avatar_url=None
    )
