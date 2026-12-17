import { useChat } from "../../hooks/useChat";
import { MemoryIndicator } from "../../components/memory/MemoryIndicator";
import { ChatWindow } from "../../components/chat/ChatWindow";
import { ProtectedRoute } from "../../components/common/ProtectedRoute";

export const ChatPage = () => {
  const { isTyping, memoryStatus, sendMessage, getHistory } = useChat();

  return (
    <ProtectedRoute>
      <section className="min-h-screen bg-background">
        <Navbar />
        <main className="flex-1 p-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Customer Chat</h2>
            <MemoryIndicator status={memoryStatus} />
            <ChatWindow />
          </div>
        </main>
      </section>
    </ProtectedRoute>
  );
};