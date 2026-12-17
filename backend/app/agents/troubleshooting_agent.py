from typing import Dict, Any, List
from ..agents.support_agent import SupportAgent

class TroubleshootingAgent(SupportAgent):
    """Agent specialized in technical troubleshooting"""

    async def troubleshoot(
        self,
        customer_id: str,
        issue: str,
        environment: str = "unknown"
    ) -> Dict[str, Any]:
        """
        Provide technical troubleshooting based on customer history
        and known solutions from memory.
        """
        # Recall memories related to similar issues
        memories = await recall_memory(customer_id, f"technical issue: {issue}")

        # Get previous solutions from memory
        previous_solutions = []
        if memories.get("memories"):
            for mem in memories["memories"]:
                if mem.get("type") == "solution":
                    previous_solutions.append(mem.get("content", ""))

        # Generate troubleshooting response
        response = await self._generate_response(
            message=f"Technical troubleshooting for: {issue}",
            memories=memories.get("memories", []),
            context={"environment": environment, "known_issues": previous_solutions}
        )

        return {
            "response": response.get("response", "Unable to generate troubleshooting steps"),
            "memories_consulted": len(memories.get("memories", [])),
            "previous_solutions_found": len(previous_solutions),
        }