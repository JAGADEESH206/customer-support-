import { Link } from "react-router-dom";

export const Sidebar = () => (
  <aside className="bg-card w-64 h-screen border-r border-border flex-shrink-0 p-6">
    <nav className="space-y-4">
      <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-primary/10 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" className="text-primary">
          <path d="M3 12l8.5-8.5 1.414 1.414L12 7.414l5.586 5.586L15 12l-8.5 8.5L12 21.586 6.414 15.986 3 12z"/>
        </svg>
        <span>Dashboard</span>
      </Link>
      <Link to="/customers" className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-primary/10 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" className="text-muted">
          <path d="M3 12h18M3 6v12c0 1.1.9 2 2 2h2M3 6V4c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2"/>
        </svg>
        <span>Customers</span>
      </Link>
      <Link to="/tickets" className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-primary/10 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" className="text-muted">
          <path d="M13.5 13.5L18 18M13.5 13.5L13.5 3M3 18l7.5 7.5"/>
        </svg>
        <span>Tickets</span>
      </Link>
    </nav>
  </aside>
);