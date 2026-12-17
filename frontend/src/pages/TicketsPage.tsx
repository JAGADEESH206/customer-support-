export const TicketsPage = () => {
  return (
    <section className="min-h-screen bg-background p-6">
      <h2 className="text-2xl font-bold mb-6">Tickets</h2>
      <TicketTable tickets={[]} />
      <TicketStatus status="open" onStatusChange={() => {}} />
    </section>
  );
};