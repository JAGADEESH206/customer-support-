from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import auth, customers, chat, memory, tickets, analytics

app = FastAPI(
    title="SupportMind AI API",
    description="Customer Support Agent with Memory-Augmented Troubleshooting",
    version="0.1.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(customers.router, prefix="/api/customers", tags=["Customers"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(memory.router, prefix="/api/memory", tags=["Memory"])
app.include_router(tickets.router, prefix="/api/tickets", tags=["Tickets"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])


@app.get("/")
async def root():
    return {"message": "SupportMind AI API is running"}


@app.get("/health")
async def health():
    return {"status": "healthy"}