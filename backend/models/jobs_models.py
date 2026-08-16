from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class JobMatchRequest(BaseModel):
    resume_text: str
    jobs: List[Dict[str, Any]]

class SaveJobRequest(BaseModel):
    job_id: str
    job_data: Dict[str, Any]

class JobListingResponse(BaseModel):
    id: str
    title: str
    company: str
    location: str
    salary: str
    type: str
    description: str
    postedDate: str
    matchScore: int
    matchReason: str
    url: str
    isSaved: bool = False
