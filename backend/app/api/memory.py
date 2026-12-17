from fastapi import APIRouter, Depends
from ..database import get_db
from ..models import customer
from typing import List, Dict, Any
import httpx
import json

router = APIRouter()

HINDSIGHT_API_KEY = "your-hindsight-api-key"
HINDSIGHT_ENDPOINT = "https://api.hindsight.vectorize.io"

@router.post("/recall")
async def recall_memory(
    customer_id: str,
    query: str,
    db: object = Depends(get_db)
):
    """Recall relevant memories for a customer"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{HINDSIGHT_ENDPOINT}/recall",
                json={
                    "customer_id": customer_id,
                    "query": query,
                    "api_key": HINDSIGHT_API_KEY,
                },
                timeout=10.0,
            )
            if response.status_code == 200:
                return response.json()
            else:
                # Fallback: return empty memories if Hindsight is unavailable
                return {"memories": [], "status": "fallback"}
    except Exception as e:
        # Fallback on error
        return {"memories": [], "status": "error", "error": str(e)}

@router.post("/retain")
async def retain_memory(
    customer_id: str,
    interaction: Dict[str, Any],
    db: object = Depends(get_db)
):
    """Store a new interaction in Hindsight memory"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{HINDSIGHT_ENDPOINT}/retain",
                json={
                    "customer_id": customer_id,
                    "interaction": interaction,
                    "api_key": HINDSIGHT_API_KEY,
                },
                timeout=10.0,
            )
            if response.status_code == 200:
                return {"status": "success", "memory_id": response.json().get("memory_id")}
            else:
                return {"status": "failed", "detail": "Hindsight API error"}
    except Exception as e:
        return {"status": "error", "detail": str(e)}

@router.get("/status/{customer_id}")
async def get_memory_status(
    customer_id: str,
    db: object = Depends(get_db)
):
    """Get memory status for a customer"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{HINDSIGHT_ENDPOINT}/status/{customer_id}",
                params={"api_key": HINDSIGHT_API_KEY},
                timeout=10.0,
            )
            if response.status_code == 200:
                return response.json()
            return {"status": "no_memory", "customer_id": customer_id}
    except Exception:
        return {"status": "unavailable", "customer_id": customer_id}