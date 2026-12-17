import { useState } from "react";
import { useChat } from "../../hooks/useChat";
import { MemoryIndicator } from "../memory/MemoryIndicator";
import { TypingIndicator } from "./TypingIndicator";
import { ChatMessage } from "./ChatMessage";

export const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const { isTyping, memoryStatus } = useChat();
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { id: Date.now(), content: userMsg, sender: "user" }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { id: Date.now(), content: data.response, sender: "assistant" }]);
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now(), content: "Error: Unable to respond", sender: "assistant" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto">
          {/* Chat Header */}
          <div className="bg-card p-4 rounded-t-xl mb-6 border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" className="text-primary">
                  <path d="M20 10.583l5.155-5.155a1.964 1.964 0 0 0 0-2.77l-2.194-2.194a1.964 1.964 0 0 0-2.77 0L8.415 15H16v2.585l2.707 2.707a1.964 1.964 0 0 0 0 2.77l-2.194 2.194a1.964 1.964 0 0 0 0 2.77l2.707 2.707H11.325l3.405 3.405a1.964 1.964 0 0 0 2.77 0l2.194-2.194a1.964 1.964 0 0 0 0-2.77L13.736 19H20v-9.417zM4 28.583a4.967 4.967 0 0 0 4.137-2.253l2.57 2.57a4.967 4.967 0 0 1-1.88 3.356L8.545 31.028l-2.093-.177a4.968 4.968 0 0 1-3.668-3.08L4 28.583z"/>
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold">SupportMind AI</h2>
                <p className="text-muted text-sm">Customer Support Agent with Memory</p>
              </div>
            </div>
          </div>

          {/* Memory Indicator */}
          <MemoryIndicator status={memoryStatus} />

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4" ref="messagesRef">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} msg={msg} />
            ))}
            {isLoading && <TypingIndicator /> }
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="border-t border-border pt-6">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder{" "}Type a message...
                disabled={isLoading}
                className="flex-1 rounded-lg border-border px-4 py-3 focus:outline-none focus:border-primary"
                autoFocus
              />
              <button type="submit" disabled={isLoading} className="px-5 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
                Send
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};