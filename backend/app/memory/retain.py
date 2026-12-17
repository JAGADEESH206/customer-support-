from typing import Dict, Any
from ..memory.hindsight_client import HindsightClient

hindsight_client = HindsightClient()


async def retain_memory(
    customer_id: str,
    interaction: Dict[str, Any],
    metadata: Dict[str, Any] = {}
) -> Dict[str, Any]:
    """
    Store a customer interaction in Hindsight memory.

    Args:
        customer_id: Unique customer identifier
        interaction: Dictionary with user_input, agent_response, outcome
        metadata: Additional metadata (timestamp, session_id, etc.)

    Returns:
        Result from Hindsight retain operation
    """
    result = await hindsight_client.retain(
        customer_id=customer_id,
        interaction=interaction,
        metadata=metadata,
    )
    return result


async def batch_retain(
    customer_id: str,
    interactions: list,
    metadata: Dict[str, Any] = {}
) -> list:
    """
    Batch retain multiple interactions.

    Args:
        customer_id: Unique customer identifier
        interactions: List of interaction dictionaries
        metadata: Additional metadata

    Returns:
        List of results from Hindsight retain operations
    """
    results = []
    for interaction in interactions:
        result = await retain_memory(customer_id, interaction, metadata)
        results.append(result)
    return results