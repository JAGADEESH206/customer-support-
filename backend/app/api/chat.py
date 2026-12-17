from fastapi import APIRouter, Depends
from ..database import get_db
from ..models import user, customer, conversation, message
from ..schemas.chat import ChatMessage, ChatResponse
from ..services.llm_service import get_llm_response
import json

router = APIRouter()

@router.post("/")
async def send_message(
    chat_data: ChatMessage,
    db: object = Depends(get_db)
):
    """Handle chat messages with memory-augmented responses"""
    # Get or create conversation
    # In production, would look up existing conversation by session ID
    conversation_id = chat_data.sessionId or str(hash(chat_data.message)) % 10000

    # Hindsight memory recall - retrieve relevant memories
    # memories = await memory_service.recall(chat_data.customerId, chat_data.message)

    # Get LLM response with memory context
    # llm_response = await get_llm_response(
    #     message=chat_data.message,
    #     context=memories,
    #     model=config.GROQ_MODEL
    # )

    # Retain this interaction in memory
    # await memory_service.retain(...)

    # Mock response for now
    response_text = f"SupportMind AI: I understand you're asking about: {chat_data.message}. Let me check your customer history and provide a memory-augmented response."

    return ChatResponse(
        response=response_text,
        sessionId=chat_data.sessionId,
        memoryStatus="active",
    )

@router.get("/history/{sessionId}")
async def get_chat_history(
    sessionId: str,
    db: object = Depends(get_db)
):
    """Get chat history for a session"""
    # In production, would query database for conversation history
    return []