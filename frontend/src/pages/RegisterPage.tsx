export const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // Registration logic
    setError("Registration not implemented yet");
  };

  return (
    <section className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="bg-card p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>
        {error && <p className="text-error mb-4 text-center">{error}</p>}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              required
              className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="john@example.com"
              required
              className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="••••••••"
              required
              className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>
          <button type="submit" className="w-full px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            Create Account
          </button>
        </form>
        <p className="text-center text-sm text-muted mt-4">
          Already have an account? <a href="/login" className="hover:text-primary">Login</a>
        </p>
      </div>
    </section>
  );
};