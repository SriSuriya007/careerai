from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class StartInterviewRequest(BaseModel):
    target_role: str = Field(..., min_length=2)
    company_name: str = Field(..., min_length=2)
    experience_level: str = "Senior"

class SubmitAnswerRequest(BaseModel):
    session_id: str
    question: str
    answer: str = Field(..., min_length=5)

class InterviewSessionResponse(BaseModel):
    id: str
    target_role: str
    company_name: str
    experience_level: str
    questions: List[str]
    current_question_index: int
    messages: List[Dict[str, Any]]
    score_avg: int
