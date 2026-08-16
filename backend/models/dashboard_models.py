from pydantic import BaseModel
from typing import List

class ActivityItemModel(BaseModel):
    id: str
    type: str
    title: str
    description: str
    timestamp: str
    icon: str

class DashboardStatsResponse(BaseModel):
    resumeAtsScore: int
    interviewsCompleted: int
    jobMatchesCount: int
    savedJobsCount: int
    recentActivities: List[ActivityItemModel]
