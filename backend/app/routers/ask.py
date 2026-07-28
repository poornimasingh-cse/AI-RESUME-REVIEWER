from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.rag import ask_resume

router = APIRouter()


class QuestionRequest(BaseModel):
    question: str


@router.post("/ask")
async def ask_question(request: QuestionRequest):
    try:
        answer = ask_resume(request.question)

        return {
            "question": request.question,
            "answer": answer
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )