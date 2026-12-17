import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export const Header = ({ title }: { title: string }) => {
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search logic
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <svg width="32" height="32" viewBox="0 0 32 32" className="text-primary">
          <path d="M20 10.583l5.155-5.155a1.964 1.964 0 0 0 0-2.77l-2.194-2.194a1.964 1.964 0 0 0-2.77 0L8.415 15H16v2.585l2.707 2.707a1.964 1.964 0 0 0 0 2.77l-2.194 2.194a1.964 1.964 0 0 0 0 2.77l2.707 2.707H11.325l3.405 3.405a1.964 1.964 0 0 0 2.77 0l2.194-2.194a1.964 1.964 0 0 0 0-2.77L13.736 19H20v-9.417zM4 28.583a4.967 4.967 0 0 0 4.137-2.253l2.57 2.57a4.967 4.967 0 0 1-1.88 3.356L8.545 31.028l-2.093-.177a4.968 4.968 0 0 1-3.668-3.08L4 28.583z"/>
        </svg>
        <span className="text-xl font-bold">SupportMind AI</span>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <span className="text-muted text-sm">Welcome back!</span>
        ) : (
          <button className="text-sm hover:text-primary transition-colors">Login</button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button className="relative group">
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-muted">
            <path d="M20 21v2h-2v-2h-4v-2h2v-4h2v4h4v2h-2v4zm-6-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2H7V7zM15 7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2h-2V7z"/>
          </svg>
        </button>
        <div className="absolute right-0 mt-2 w-24 bg-card border border-border rounded-md px-3 py-1 shadow-sm hidden group-hover:block">
          <a href="#" className="block text-sm hover:text-primary py-1">Profile</a>
          <a href="#" className="block text-sm hover:text-primary py-1">Settings</a>
          <button onClick={logout} className="block w-full text-sm text-red-500 hover:text-red-600 py-1">Logout</button>
        </div>
      </div>
    </header>
  );
};