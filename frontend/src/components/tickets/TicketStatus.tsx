interface TicketStatusProps {
  status: "open" | "in-progress" | "resolved";
  onStatusChange: (newStatus: "open" | "in-progress" | "resolved") => void;
}

export const TicketStatus = ({ status, onStatusChange }: TicketStatusProps) => {
  const statusOptions = {
    open: { label: "Open", color: "blue" },
    "in-progress": { label: "In Progress", color: "orange" },
    resolved: { label: "Resolved", color: "green" },
  };

  return (
    <div>
      <p className="text-sm text-muted mb-2">Current Status</p>
      <div className="space-y-1">
        {Object.entries(statusOptions).map(([key, { label, color }]) => (
          <button
            key={key}
            onClick={() => onStatusChange(key as "open" | "in-progress" | "resolved")}
            className={`px-3 py-1 rounded text-sm font-medium ${
              key === status ? `bg-${color}-100 text-${color}-800` : `text-${color}-600 hover:bg-${color}-50`}
            } transition-colors`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};