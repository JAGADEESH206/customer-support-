interface MemoryCardProps {
  memories: {
    id: string;
    content: string;
    createdAt: string;
    type: "recall" | "reflect" | "retain";
  }[];
}

export const MemoryCard = ({ memories }: MemoryCardProps) => {
  return (
    <div className="bg-card p-6 rounded-lg border-border mb-4">
      <h3 className="text-lg font-semibold mb-4">Customer Memory</h3>
      <div className="space-y-3">
        {memories.map((memory) => (
          <div key={memory.id} className="p-3 rounded-lg border border-border transition-colors hover:border-primary">
            <p className="text-sm line-clamp-3">{memory.content}</p>
            <p className="text-xs text-muted mt-1">
              {new Date(memory.createdAt).toLocaleDateString()} • {memory.type}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};