export const TypingIndicator = () => (
  <div className="flex items-start gap-3">
    <div className="flex-1 rounded-lg px-4 py-2 text-sm bg-card border-border animate-bounce">
      <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
      <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ transitionDelay: "0.1s" }} />
      <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ transitionDelay: "0.2s" }} />
    </div>
  </div>
);