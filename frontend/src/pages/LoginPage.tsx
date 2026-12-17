export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <section className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="bg-card p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
        {error && <p className="text-error mb-4 text-center">{error}</p>}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              required
              className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
            />
          </div>
          <button type="submit" className="w-full px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-muted mt-4">
          Don't have an account? <a href="/register" className="hover:text-primary">Register</a>
        </p>
      </div>
    </section>
  );
};