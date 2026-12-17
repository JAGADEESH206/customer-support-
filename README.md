# SupportMind AI

Customer Support Agent with Memory-Augmented Troubleshooting

## Project Overview

SupportMind AI is a customer support agent that leverages Hindsight memory to remember, recall, and learn from past interactions. Unlike stateless chatbots, SupportMind AI builds persistent customer memory, adapts to user behavior, and improves over time.

## Technology Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Backend**: Python + FastAPI
- **AI**: Groq API (qwen/qwen3-32b model)
- **Memory**: Hindsight (Vectorize memory system)
- **Database**: PostgreSQL (Supabase)
- **Authentication**: JWT

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- PostgreSQL database
- Groq API key
- Hindsight API key

### Installation

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Backend

```bash
cd backend
cp .env.example .env
# Fill in your API keys
uvicorn app.main:app --reload
```

### Environment Variables

Create a `.env` file in the `backend` directory:

```
GROQ_API_KEY=your-groq-api-key
GROQ_MODEL=qwen/qwen3-32b

HINDSIGHT_API_KEY=your-hindsight-api-key
HINDSIGHT_ENDPOINT=https://api.hindsight.vectorize.io

DATABASE_URL=postgresql://localhost/supportmind

SECRET_KEY=your-super-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Project Structure

```
SupportMind-AI/
├── frontend/       # React + Vite frontend
│   ├── src/        # Source code
│   ├── components/ # Reusable components
│   ├── pages/      # Page components
│   ├── services/   # API services
│   ├── hooks/      # Custom React hooks
│   ├── context/    # React context (Auth)
│   └── types/      # TypeScript types
├── backend/        # FastAPI backend
│   ├── app/        # Application code
│   ├── agents/     # AI agents (support, troubleshooting, escalation)
│   ├── memory/     # Hindsight memory integration
│   ├── services/   # Business services
│   ├── models/     # SQLAlchemy models
│   └── database/   # Database configuration
├── database/       # SQL schemas and seed data
├── docs/           # Documentation
└── .gitignore
```

## Key Features

### Memory-Augmented Support

- **Recall**: Retrieve relevant customer memories and past issues
- **Retain**: Store new interactions for future learning
- **Context-aware responses**: Reference customer history in real-time

### AI-Powered Chat

- Natural language understanding via Groq API
- Memory-augmented responses
- Conversation history management

### Support Ticket Management

- Create and track support tickets
- Priority-based routing
- Status tracking (open, in-progress, resolved)

### Customer Dashboard

- Customer overview and history
- Analytics and metrics
- Recent activity feed

## API Endpoints

### Authentication

- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user

### Chat

- `POST /api/chat` - Send message
- `GET /api/chat/history/{sessionId}` - Get chat history

### Memory

- `POST /api/memory/recall` - Recall memories
- `POST /api/memory/retain` - Store interaction

### Tickets

- `POST /api/tickets` - Create ticket
- `GET /api/tickets/{customerId}` - Get customer tickets

### Customers

- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer details

## Development

### Frontend Development

The frontend uses Vite with React and TypeScript. Components are organized by feature:

- `components/common/` - Shared UI components
- `components/chat/` - Chat-related components
- `components/memory/` - Memory display components
- `components/dashboard/` - Dashboard components
- `hooks/useChat/` - Chat hook with memory integration
- `services/api.ts` - API service layer

### Backend Development

The backend uses FastAPI with SQLAlchemy for database operations. Key modules:

- `app/main.py` - FastAPI application entry point
- `app/config.py` - Configuration and environment variables
- `app/agents/support_agent.py` - Main support agent logic
- `app/memory/hindsight_client.py` - Hindsight API client
- `app/services/llm_service.py` - Groq LLM integration
- `app/api/` - API route handlers

## License

MIT License - see the LICENSE file for details.