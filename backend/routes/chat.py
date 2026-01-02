from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from uuid import UUID
from database import get_session
from services import chat_service
from pydantic import BaseModel

router = APIRouter(
    prefix="/api",
    tags=["chat"],
)

class ChatRequest(BaseModel):
    message: str

@router.post("/{user_id}/chat")

async def chat(user_id: UUID, request: ChatRequest, session: Session = Depends(get_session)):

    try:

        response = chat_service.process_message(session, user_id, request.message)

        return {"response": response}

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))



@router.get("/{user_id}/chat/history")

async def get_chat_history(user_id: UUID, session: Session = Depends(get_session)):

    try:

        conversation = chat_service.get_or_create_conversation(session, user_id)

        history = chat_service.get_history(session, conversation.id, limit=50)

        return history

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))
