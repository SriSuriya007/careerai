from fastapi import APIRouter, HTTPException, Depends, status
from typing import Dict, Any, List
from models.interview_models import (
    StartInterviewRequest,
    SubmitAnswerRequest,
    InterviewSessionResponse
)
from services.gemini_client import gemini_client
from core.security import get_current_user, AuthenticatedUser
import logging
import uuid

logger = logging.getLogger("careerai.interview")
router = APIRouter(prefix="/api/interview", tags=["Interview Prep"])

@router.post("/start", response_model=Dict[str, Any])
async def start_interview_session(
    body: StartInterviewRequest,
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        questions = await gemini_client.generate_interview_questions(
            body.target_role, body.experience_level
        )
        session_id = f"sess_{uuid.uuid4().hex[:8]}"
        initial_message = {
            "id": f"msg_{uuid.uuid4().hex[:8]}",
            "sender": "ai",
            "text": f"Welcome to your AI Mock Interview for {body.target_role} at {body.company_name}! "
                    f"Let's get started with Question 1: {questions[0]}",
            "timestamp": "Just now"
        }
        return {
            "session_id": session_id,
            "target_role": body.target_role,
            "company_name": body.company_name,
            "experience_level": body.experience_level,
            "questions": questions,
            "current_question_index": 0,
            "messages": [initial_message],
            "score_avg": 85
        }
    except Exception as e:
        logger.error(f"Error starting interview: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to start interview session: {str(e)}"
        )

@router.post("/answer", response_model=Dict[str, Any])
async def submit_interview_answer(
    body: SubmitAnswerRequest,
    user: AuthenticatedUser = Depends(get_current_user)
):
    try:
        evaluation = await gemini_client.evaluate_interview_answer(
            body.question, body.answer
        )
        return {
            "session_id": body.session_id,
            "evaluation": evaluation,
            "next_question": evaluation.get("next_question", "Describe your experience with agile workflows.")
        }
    except Exception as e:
        logger.error(f"Error evaluating interview answer: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Answer evaluation failed: {str(e)}"
        )

@router.get("/history", response_model=List[Dict[str, Any]])
async def get_interview_history(user: AuthenticatedUser = Depends(get_current_user)):
    return [
        {
            "id": "sess-1",
            "target_role": "Senior Frontend Engineer",
            "company_name": "TechCorp",
            "score_avg": 88,
            "created_at": "2026-08-15"
        }
    ]
