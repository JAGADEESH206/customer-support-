export const SettingsPage = () => {
  return (
    <section className="min-h-screen bg-background p-6">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>
      <div className="bg-card p-6 rounded-lg border-border max-w-md mx-auto">
        <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary" readOnly />
            <p className="text-xs text-muted mt-1">Your SupportMind AI email address</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Preferred Language</label>
            <select className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>
          <button className="w-full px-6 py-3 rounded-lg bg-error text-white hover:bg-error/90 transition-colors">
            Change Password
          </button>
          <button className="w-full px-6 py-3 rounded-lg border-error text-error hover:bg-error/5 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </section>
  );
};