import { ProtectedRoute } from "../components/common/ProtectedRoute";
import { DashboardPage } from "../pages/DashboardPage";

export const DashboardPage = () => {
  return (
    <ProtectedRoute>
      <section className="min-h-screen bg-background">
        <Navbar />
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
          {/* Dashboard content will be rendered here */}
          <p className="text-muted">Dashboard placeholder - to be implemented</p>
        </main>
      </section>
    </ProtectedRoute>
  );
};