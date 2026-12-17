import { useState, useEffect } from "react";
import { chatService } from "../services/api";

export const useChat = () => {
  const [isTyping, setIsTyping] = useState(false);
  const [memoryStatus, setMemoryStatus] = useState("none");

  const sendMessage = async (message: string, sessionId?: string) => {
    setIsTyping(true);
    try {
      const response = await chatService.sendMessage(message, sessionId);
      setMemoryStatus(response.memoryStatus || "active");
      return response;
    } catch (error) {
      console.error("Chat error:", error);
      throw error;
    } finally {
      setIsTyping(false);
    }
  };

  const getHistory = async (sessionId: string) => {
    return await chatService.getHistory(sessionId);
  };

  return { isTyping, memoryStatus, sendMessage, getHistory };
};