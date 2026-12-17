import os
import httpx
from typing import Dict, Any, List, Optional

# Hindsight Client - interacts with the Hindsight memory system
HINDSIGHT_BASE_URL = os.getenv("HINDSIGHT_ENDPOINT", "https://api.hindsight.vectorize.io")
HINDSIGHT_API_KEY = os.getenv("HINDSIGHT_API_KEY", "your-hindsight-api-key")


class HindsightClient:
    """Client for interacting with Hindsight memory system"""

    def __init__(self):
        self.base_url = HINDSIGHT_BASE_URL.rstrip("/")
        self.api_key = HINDSIGHT_API_KEY

    async def recall(
        self,
        customer_id: str,
        query: str,
        limit: int = 5
    ) -> Dict[str, Any]:
        """
        Recall relevant memories for a customer given a query.

        Args:
            customer_id: The customer's unique identifier
            query: The search/query text to find relevant memories
            limit: Maximum number of memories to return

        Returns:
            Dictionary with memories and status
        """
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    f"{self.base_url}/recall",
                    json={
                        "customer_id": customer_id,
                        "query": query,
                        "limit": limit,
                        "api_key": self.api_key,
                    },
                    timeout=15.0,
                )
                if response.status_code == 200:
                    return response.json()
                else:
                    return {
                        "memories": [],
                        "status": "error",
                        "error": f"Hindsight API returned {response.status_code}"
                    }
            except httpx.RequestError as e:
                return {
                    "memories": [],
                    "status": "unavailable",
                    "error": f"Hindsight request failed: {str(e)}"
                }

    async def retain(
        self,
        customer_id: str,
        interaction: Dict[str, Any],
        metadata: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """
        Store a new interaction in Hindsight memory.

        Args:
            customer_id: The customer's unique identifier
            interaction: Dictionary containing user_input, agent_response, outcome
            metadata: Optional additional metadata

        Returns:
            Dictionary with storage status and memory ID
        """
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    f"{self.base_url}/retain",
                    json={
                        "customer_id": customer_id,
                        "interaction": interaction,
                        "metadata": metadata or {},
                        "api_key": self.api_key,
                    },
                    timeout=15.0,
                )
                if response.status_code == 200:
                    return response.json()
                else:
                    return {
                        "status": "error",
                        "error": f"Hindsight API returned {response.status_code}"
                    }
            except httpx.RequestError as e:
                return {
                    "status": "unavailable",
                    "error": f"Hindsight request failed: {str(e)}"
                }

    async def get_status(
        self,
        customer_id: str
    ) -> Dict[str, Any]:
        """
        Get memory status for a customer.

        Args:
            customer_id: The customer's unique identifier

        Returns:
            Dictionary with memory status information
        """
        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    f"{self.base_url}/status/{customer_id}",
                    params={"api_key": self.api_key},
                    timeout=15.0,
                )
                if response.status_code == 200:
                    return response.json()
                return {"status": "unknown", "customer_id": customer_id}
            except httpx.RequestError:
                return {"status": "unavailable", "customer_id": customer_id}