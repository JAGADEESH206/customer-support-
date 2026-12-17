interface StatsCardProps {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}

export const StatsCard = ({ label, value, trend, icon }: StatsCardProps) => {
  const trendClasses = {
    up: "text-green-500",
    down: "text-red-500",
    neutral: "text-muted",
  };

  return (
    <div className="bg-card p-6 rounded-lg border-border flex flex-col items-start gap-3">
      <div className="flex items-start justify-between w-full">
        <span className="text-sm text-muted">{label}</span>
        <span className={`text-2xl font-bold ${trendClasses[trend]}`}>{value}</span>
      </div>
      <p className="text-xs text-muted line-clamp-2">
        {label === "Tickets" ? "Active support tickets" : ""}
      </p>
    </div>
  );
};