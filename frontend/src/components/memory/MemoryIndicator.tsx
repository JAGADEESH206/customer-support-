interface MemoryIndicatorProps {
  status: "active" | "inactive" | "learning" | "none";
}

export const MemoryIndicator = ({ status }: MemoryIndicatorProps) => {
  const colors = {
    active: "text-primary",
    inactive: "text-muted",
    learning: "text-warning",
    none: "text-error",
  };

  const labels = {
    active: "Memory Active",
    inactive: "Memory Inactive",
    learning: "Learning Mode",
    none: "No Memory",
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg text-xs ${colors[status]} border border-${colors[status]}/20`}>
      <svg width="14" height="14" viewBox="0 0 24 24" className={labels[status] === "Memory Active" ? "text-primary" : "text-muted"}>
        {status === "active" && <path d="M12 6v6l4 2" />}
        {status === "learning" && <path d="M12 6v6l4 2" />}
      </svg>
      <span>{labels[status]}</span>
    </div>
  );
};