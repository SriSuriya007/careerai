from pydantic import BaseModel, EmailStr
from typing import Optional

class UpdateProfileRequest(BaseModel):
    full_name: str
    email: EmailStr
    target_role: str
    experience_level: str
    location: str
    bio: str
    avatar_url: Optional[str] = None
