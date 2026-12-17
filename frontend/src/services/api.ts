const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export const authService = {
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error("Login failed");
    return response.json();
  },

  register: async (name: string, email: string, password: string) => {
    const response = await fetch(`${API_BASE}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (!response.ok) throw new Error("Registration failed");
    return response.json();
  },

  logout: async () => {
    await fetch(`${API_BASE}/api/auth/logout`, { method: "POST" });
  },
};

export const chatService = {
  sendMessage: async (message: string, sessionId?: string) => {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId }),
    });
    if (!response.ok) throw new Error("Chat failed");
    return response.json();
  },

  getHistory: async (sessionId: string) => {
    const response = await fetch(`${API_BASE}/api/chat/history/${sessionId}`);
    if (!response.ok) throw new Error("Failed to fetch history");
    return response.json();
  },
};

export const memoryService = {
  recall: async (customerId: string, query: string) => {
    const response = await fetch(`${API_BASE}/api/memory/recall`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId, query }),
    });
    if (!response.ok) throw new Error("Memory recall failed");
    return response.json();
  },

  retain: async (customerId: string, interaction: {
    userInput: string;
    agentResponse: string;
    outcome: string;
  }) => {
    const response = await fetch(`${API_BASE}/api/memory/retain`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId, interaction }),
    });
    if (!response.ok) throw new Error("Memory retain failed");
    return response.json();
  },
};

export const ticketService = {
  createTicket: async (customerId: string, issue: string, priority: "low" | "medium" | "high") => {
    const response = await fetch(`${API_BASE}/api/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId, issue, priority }),
    });
    if (!response.ok) throw new Error("Ticket creation failed");
    return response.json();
  },

  getTickets: async (customerId: string) => {
    const response = await fetch(`${API_BASE}/api/tickets/${customerId}`);
    if (!response.ok) throw new Error("Failed to fetch tickets");
    return response.json();
  },
};

export const customerService = {
  getCustomers: async () => {
    const response = await fetch(`${API_BASE}/api/customers`);
    if (!response.ok) throw new Error("Failed to fetch customers");
    return response.json();
  },

  getCustomer: async (customerId: string) => {
    const response = await fetch(`${API_BASE}/api/customers/${customerId}`);
    if (!response.ok) throw new Error("Failed to fetch customer");
    return response.json();
  },
};