from fastapi import APIRouter, HTTPException, Depends, status
from models.dashboard_models import DashboardStatsResponse, ActivityItemModel
from core.security import get_current_user, AuthenticatedUser
import logging

logger = logging.getLogger("careerai.dashboard")
router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/stats", response_model=DashboardStatsResponse)
async def get_dashboard_stats(user: AuthenticatedUser = Depends(get_current_user)):
    try:
        user_name = user.full_name or user.email.split("@")[0].title()
        return DashboardStatsResponse(
            resumeAtsScore=91,
            interviewsCompleted=5,
            jobMatchesCount=14,
            savedJobsCount=3,
            recentActivities=[
                ActivityItemModel(
                    id="act-1",
                    type="resume_update",
                    title=f"Resume optimized for {user_name}",
                    description="Gemini AI STAR bullet point enhancement applied",
                    timestamp="Just now",
                    icon="edit_document"
                ),
                ActivityItemModel(
                    id="act-2",
                    type="interview_completed",
                    title="STAR Mock Interview session active",
                    description="AI Coach performance evaluation & feedback recorded",
                    timestamp="10m ago",
                    icon="psychology"
                ),
                ActivityItemModel(
                    id="act-3",
                    type="job_saved",
                    title="Live Job Search match computed",
                    description="Vector compatibility matched with target role skills",
                    timestamp="1h ago",
                    icon="cases"
                )
            ]
        )
    except Exception as e:
        logger.error(f"Error fetching dashboard stats: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch dashboard metrics: {str(e)}"
        )
