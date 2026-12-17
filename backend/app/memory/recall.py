from typing import Dict, Any, List
from ..memory.hindsight_client import HindsightClient

hindsight_client = HindsightClient()


async def recall_memory(
    customer_id: str,
    query: str,
    limit: int = 5
) -> Dict[str, Any]:
    """
    Recall relevant memories for a customer given a query.

    Args:
        customer_id: Unique customer identifier
        query: Search/query text to find relevant memories
        limit: Maximum number of memories to retrieve

    Returns:
        Dictionary with memories and status information
    """
    result = await hindsight_client.recall(
        customer_id=customer_id,
        query=query,
        limit=limit,
    )
    return result


async def get_customer_memory_status(
    customer_id: str
) -> Dict[str, Any]:
    """
    Get the memory status for a customer.

    Args:
        customer_id: Unique customer identifier

    Returns:
        Dictionary with memory status
    """
    result = await hindsight_client.get_status(customer_id=customer_id)
    return result