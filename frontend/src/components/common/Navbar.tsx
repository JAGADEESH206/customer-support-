import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 32 32" className="text-primary">
            <path d="M20 10.583l5.155-5.155a1.964 1.964 0 0 0 0-2.77l-2.194-2.194a1.964 1.964 0 0 0-2.77 0L8.415 15H16v2.585l2.707 2.707a1.964 1.964 0 0 0 0 2.77l-2.194 2.194a1.964 1.964 0 0 0 0 2.77l2.707 2.707H11.325l3.405 3.405a1.964 1.964 0 0 0 2.77 0l2.194-2.194a1.964 1.964 0 0 0 0-2.77L13.736 19H20v-9.417zM4 28.583a4.967 4.967 0 0 0 4.137-2.253l2.57 2.57a4.967 4.967 0 0 1-1.88 3.356L8.545 31.028l-2.093-.177a4.968 4.968 0 0 1-3.668-3.08L4 28.583z"/>
          </svg>
          <span className="text-xl font-bold">SupportMind</span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <a href="#dashboard" className="text-muted hover:text-primary transition-colors">Dashboard</a>
        <a href="#customers" className="text-muted hover:text-primary transition-colors">Customers</a>
        <a href="#tickets" className="text-muted hover:text-primary transition-colors">Tickets</a>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="text-muted text-sm">Welcome, {user.name}</span>
            <button
              onClick={logout}
              className="text-sm hover:text-primary transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="#login" className="text-sm hover:text-primary transition-colors">Login</a>
            <a href="#register" className="text-sm ml-2 hover:text-primary transition-colors">Register</a>
          </>
        )}
      </div>

      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden p-2"
        aria-label="Open menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" className="text-muted">
          <path d="M3 12l8.5-8.5 1.414 1.414L12 7.414l5.586 5.586L15 12l-8.5 8.5L12 21.586 6.414 15.986 3 12z"/>
        </svg>
      </button>
    </nav>
  );
};