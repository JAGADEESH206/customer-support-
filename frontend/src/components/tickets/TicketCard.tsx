interface TicketCardProps {
  ticket: {
    id: string;
    customerId: string;
    issue: string;
    priority: "low" | "medium" | "high";
    status: "open" | "in-progress" | "resolved";
    createdAt: string;
  };
}

export const TicketCard = ({ ticket }: TicketCardProps) => {
  const priorityClasses = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  const statusClasses = {
    open: "bg-blue-100 text-blue-800",
    "in-progress": "bg-orange-100 text-orange-800",
    resolved: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="bg-card p-4 rounded-lg border border-border hover:border-primary transition-colors mb-3">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium">{ticket.issue.substring(0, 60)}{ticket.issue.length > 60 ? "..." : ""}</h3>
          <p className="text-muted text-sm mt-1">{new Date(ticket.createdAt).toLocaleDateString()}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${priorityClasses[ticket.priority]}`}>
          {ticket.priority}
        </span>
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusClasses[ticket.status]}`}>
          {ticket.status}
        </span>
      </div>
    </div>
  );
};