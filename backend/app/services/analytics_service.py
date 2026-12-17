from typing import Dict, Any, List
from datetime import datetime, timedelta

class AnalyticsService:
    """Service for analytics and metrics"""

    @staticmethod
    def get_dashboard_stats() -> Dict[str, Any]:
        """Get dashboard statistics"""
        return {
            "total_customers": 1247,
            "active_tickets": 342,
            "resolved_today": 28,
            "average_resolution_time": "4.2 hours",
            "customer_satisfaction": 4.7,
        }

    @staticmethod
    def get_conversion_funnel() -> Dict[str, List[Any]]:
        """Get conversion funnel data"""
        return {
            "stages": ["Visited", "Logged In", "Started Chat", "Ticket Created", "Resolved"],
            "conversion_rates": [100, 23, 15, 8, 65],
        }

    @staticmethod
    def get_recent_activities() -> List[Dict[str, Any]]:
        """Get recent activities for dashboard"""
        return [
            {
                "id": "1",
                "type": "ticket_created",
                "title": "New ticket created - Customer ABC Corp",
                "time": "2 min ago",
            },
            {
                "id": "2",
                "type": "memory_retained",
                "title": "Memory retained from previous interaction",
                "time": "15 min ago",
            },
            {
                "id": "3",
                "type": "agent_learning",
                "title": "Agent learned from new interaction",
                "time": "32 min ago",
            },
        ]