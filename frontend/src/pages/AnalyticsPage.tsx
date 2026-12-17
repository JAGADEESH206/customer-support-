export const AnalyticsPage = () => {
  const sampleData = [
    { name: "Jan", uv: 4000, pv: 2400, amt: 2400 },
    { name: "Feb", uv: 3000, pv: 1398, amt: 2210 },
    { name: "Mar", uv: 2400, pv: 980, amt: 2338 },
    { name: "Apr", uv: 2000, pv: 380, amt: 2400 },
    { name: "May", uv: 2780, pv: 390, amt: 2400 },
    { name: "Jun", uv: 1890, pv: 480, amt: 2400 },
  ];

  return (
    <section className="min-h-screen bg-background p-6">
      <h2 className="text-2xl font-bold mb-6">Analytics</h2>
      <AnalyticsChart data={sampleData} />
    </section>
  );
};