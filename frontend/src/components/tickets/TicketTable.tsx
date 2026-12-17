interface TicketTableProps {
  tickets: {
    id: string;
    customerId: string;
    issue: string;
    priority: "low" | "medium" | "high";
    status: "open" | "in-progress" | "resolved";
    createdAt: string;
  }[];
}

export const TicketTable = ({ tickets }: TicketTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full rounded-lg border-border">
        <thead>
          <tr>
            <th className="p-3 text-left text-sm font-medium">Issue</th>
            <th className="p-3 text-left text-sm font-medium">Priority</th>
            <th className="p-3 text-left text-sm font-medium">Status</th>
            <th className="p-3 text-left text-sm font-medium">Created</th>
            <th className="p-3 text-left text-sm font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="border-b border-border">
              <td className="p-3">{ticket.issue.substring(0, 50)}{ticket.issue.length > 50 ? "..." : ""}</td>
              <td className="p-3">
                <span className="px-2 py-1 rounded text-xs font-medium">
                  {ticket.priority}
                </span>
              </td>
              <td className="p-3">
                <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                  {ticket.status}
                </span>
              </td>
              <td className="p-3 text-sm text-muted">
                {new Date(ticket.createdAt).toLocaleDateString()}
              </td>
              <td className="p-3 text-sm">
                <button className="text-primary hover:underline">View</button>
                <button className="text-error ml-2 hover:underline">Resolve</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};