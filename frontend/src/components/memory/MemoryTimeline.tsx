interface MemoryTimelineProps {
  memories: {
    id: string;
    content: string;
    createdAt: string;
    type: string;
  }[];
}

export const MemoryTimeline = ({ memories }: MemoryTimelineProps) => {
  const sorted = [...memories].sort((a, b) =>
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div className="bg-card p-6 rounded-lg border-border">
      <h3 className="text-lg font-semibold mb-4">Memory Timeline</h3>
      <div className="space-y-2">
        {sorted.map((memory) => (
          <div key={memory.id} className="flex items-start gap-3 p-3 rounded-lg border-border">
            <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" className="text-primary">
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm line-clamp-2">{memory.content}</p>
              <p className="text-xs text-muted">{new Date(memory.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};