from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class UserLoginRequest(BaseModel):
    email: EmailStr
    password: Optional[str] = None

class UserSignupRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(..., min_length=2)
    password: Optional[str] = None

class UserProfileResponse(BaseModel):
    id: str
    email: str
    full_name: str
    target_role: str
    experience_level: str
    location: str
    bio: str
    avatar_url: Optional[str] = None
