export const MemoryPage = () => {
  return (
    <section className="min-h-screen bg-background p-6">
      <h2 className="text-2xl font-bold mb-6">Memory</h2>
      <MemoryCard memories={[]} />
      <MemoryTimeline memories={[]} />
    </section>
  );
};