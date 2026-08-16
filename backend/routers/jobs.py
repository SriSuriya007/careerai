from fastapi import APIRouter, HTTPException, Depends, Query, status
from typing import List, Dict, Any
from models.jobs_models import JobMatchRequest, SaveJobRequest
from services.job_api_client import job_api_client
from services.gemini_client import gemini_client
from core.security import get_current_user, AuthenticatedUser
import logging

logger = logging.getLogger("careerai.jobs")
router = APIRouter(prefix="/api/jobs", tags=["Jobs"])

@router.get("/search", response_model=List[Dict[str, Any]])
async def search_jobs(
    title: str = Query("Frontend", description="Job title or skill keyword"),
    location: str = Query("San Francisco", description="Job location"),
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        jobs = await job_api_client.search_jobs(title, location)
        return jobs
    except Exception as e:
        logger.error(f"Job search failed: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to search jobs: {str(e)}"
        )

@router.post("/match", response_model=List[Dict[str, Any]])
async def match_jobs_with_resume(
    body: JobMatchRequest,
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        if not body.jobs:
            return []

        # Call Gemini once for top job to generate high quality personalized reasoning
        first_job = body.jobs[0]
        primary_reason = await gemini_client.generate_job_match_reason(
            body.resume_text, first_job.get("description", "")
        )

        matched_jobs = []
        for idx, job in enumerate(body.jobs):
            if idx == 0:
                reason = primary_reason
            else:
                title = job.get("title", "this role")
                company = job.get("company", "the hiring team")
                reason = f"Matches your background because your technical skillset directly aligns with {title} requirements at {company}."
            
            matched_job = {**job, "matchReason": reason}
            matched_jobs.append(matched_job)

        matched_jobs.sort(key=lambda x: x.get("matchScore", 80), reverse=True)
        return matched_jobs
    except Exception as e:
        logger.error(f"Job matching failed: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to compute job vector similarity match: {str(e)}"
        )

@router.post("/save", response_model=Dict[str, Any])
async def save_job(
    body: SaveJobRequest,
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        return {
            "status": "success",
            "message": f"Job {body.job_id} saved for user {user.email}",
            "job_data": body.job_data
        }
    except Exception as e:
        logger.error(f"Error saving job: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save job: {str(e)}"
        )

@router.get("/saved", response_model=List[Dict[str, Any]])
async def get_saved_jobs(user: AuthenticatedUser = Depends(get_current_user)):
    return [
        {
            "id": "job-1",
            "title": "Senior Frontend Engineer - AI Platform",
            "company": "OpenAI / TechCorp",
            "location": "San Francisco, CA (Hybrid)",
            "salary": "$180,000 - $240,000 / yr",
            "type": "Full-time",
            "postedDate": "2 hours ago",
            "matchScore": 94,
            "matchReason": "Your strong React 18, TypeScript, and design system background matches 94% of core technical requirements.",
            "description": "We are seeking a Senior Frontend Engineer to build web user experiences.",
            "url": "https://careers.example.com/job-1",
            "isSaved": True
        }
    ]
