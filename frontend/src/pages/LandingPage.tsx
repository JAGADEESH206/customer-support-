export const LandingPage = () => {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="bg-card p-8 rounded-2xl text-center max-w-4xl">
        <div className="mb-6">
          <svg width="48" height="48" viewBox="0 0 32 32" className="mx-auto mb-4 text-primary">
            <path d="M20 10.583l5.155-5.155a1.964 1.964 0 0 0 0-2.77l-2.194-2.194a1.964 1.964 0 0 0-2.77 0L8.415 15H16v2.585l2.707 2.707a1.964 1.964 0 0 0 0 2.77l-2.194 2.194a1.964 1.964 0 0 0 0 2.77l2.707 2.707H11.325l3.405 3.405a1.964 1.964 0 0 0 2.77 0l2.194-2.194a1.964 1.964 0 0 0 0-2.77L13.736 19H20v-9.417zM4 28.583a4.967 4.967 0 0 0 4.137-2.253l2.57 2.57a4.967 4.967 0 0 1-1.88 3.356L8.545 31.028l-2.093-.177a4.968 4.968 0 0 1-3.668-3.08L4 28.583z"/>
          </svg>
        </div>
        <h1 className="text-4xl font-bold mb-4">SupportMind AI</h1>
        <p className="text-muted text-lg mb-8">
          Customer Support Agent with Memory-Augmented Troubleshooting
        </p>
        <div className="space-y-3">
          <button className="px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-lg border-border hover:bg-card transition-colors">
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
};