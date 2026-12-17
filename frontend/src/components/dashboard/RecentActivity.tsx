interface RecentActivityProps {
  activities: {
    id: string;
    type: "message" | "ticket" | "memory";
    title: string;
    time: string;
    avatar?: string;
  }[];
}

export const RecentActivity = ({ activities }: RecentActivityProps) => {
  return (
    <div className="bg-card p-6 rounded-lg border-border">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg border-border">
            <div className="w-8 h-8 rounded bg-primary/10 flex-shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" className="text-primary">
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm line-clamp-1">{activity.title}</p>
              <p className="text-xs text-muted">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};