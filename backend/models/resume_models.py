from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ResumeImproveRequest(BaseModel):
    section_type: str = Field(..., description="bullet or summary")
    text: str = Field(..., min_length=3)
    target_role: Optional[str] = Field(default="Software Engineer", description="Target job role")

class ResumeImproveResponse(BaseModel):
    improved_text: str

class ATSScoreRequest(BaseModel):
    resume_text: str = Field(..., min_length=10)
    job_description: str = Field(..., min_length=10)

class ATSScoreResponse(BaseModel):
    score: int
    missing_keywords: List[str]
    matching_keywords: List[str]
    feedback: List[str]

class ResumeSaveRequest(BaseModel):
    title: str
    targetRole: str
    personalInfo: Dict[str, Any]
    summary: str
    experience: List[Dict[str, Any]]
    education: List[Dict[str, Any]]
    skills: List[str]
    atsScore: Optional[int] = 85
