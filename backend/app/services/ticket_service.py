from typing import List, Optional
from ..models.ticket import Ticket
from ..database import get_db

class TicketService:
    """Service for managing support tickets"""

    @staticmethod
    async def create_ticket(
        customer_id: int,
        issue: str,
        priority: str = "medium"
    ) -> Optional[Ticket]:
        """Create a new support ticket"""
        from ..database import SessionLocal
        db = SessionLocal()
        try:
            from ..models.ticket import Ticket as TicketModel
            ticket = TicketModel(
                customer_id=customer_id,
                issue=issue,
                priority=priority,
                status="open"
            )
            db.add(ticket)
            db.commit()
            db.refresh(ticket)
            return ticket
        except Exception as e:
            db.rollback()
            raise e
        finally:
            db.close()

    @staticmethod
    async def get_tickets_by_customer(
        customer_id: int,
        status: Optional[str] = None
    ) -> List[Ticket]:
        """Get tickets for a customer, optionally filtered by status"""
        from ..database import SessionLocal
        db = SessionLocal()
        try:
            query = db.query(Ticket).filter(Ticket.customer_id == customer_id)
            if status:
                query = query.filter(Ticket.status == status)
            return query.all()
        finally:
            db.close()

    @staticmethod
    async def update_ticket_status(
        ticket_id: int,
        new_status: str
    ) -> Optional[Ticket]:
        """Update a ticket status"""
        from ..database import SessionLocal
        db = SessionLocal()
        try:
            ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
            if ticket:
                ticket.status = new_status
                db.commit()
                db.refresh(ticket)
            return ticket
        except Exception as e:
            db.rollback()
            raise e
        finally:
            db.close()