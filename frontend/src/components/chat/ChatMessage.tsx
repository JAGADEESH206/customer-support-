interface ChatMessageProps {
  msg: {
    id: number;
    content: string;
    sender: "user" | "assistant";
  };
}

export const ChatMessage = ({ msg }: ChatMessageProps) => {
  const isUser = msg.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-3}>
      <div className={`max-w-70 rounded-lg px-4 py-2 text-sm ${isUser ? "bg-primary/20 text-primary" : "bg-card text-muted"} ${!isUser ? "border border-border" : ""}`}>
        {msg.content}
      </div>
      {isUser && (
        <svg width="20" height="20" viewBox="0 0 24 24" className="text-primary/60 ml-2">
          <path d="M13.5 13.5L18 18M13.5 13.5L13.5 3M3 18l7.5 7.5"/>
        </svg>
      )}
    </div>
  );
};