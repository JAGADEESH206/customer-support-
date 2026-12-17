from typing import Dict, Any, List

# Prompt templates for the support agent

SYSTEM_PROMPT = """You are SupportMind AI, a customer support agent with memory capabilities.

Your role:
1. Help customers troubleshoot their issues
2. Remember customer history and preferences
3. Learn from past interactions to improve future responses
4. Provide personalized, context-aware support

Guidelines:
- Always reference relevant customer history when available
- Be concise and practical in your responses
- Acknowledge when you don't have enough information
- Learn from each interaction
- Use the Hindsight memory system to recall past issues and solutions

You have access to customer memory through the Hindsight system. Use this to:
- Recall previous issues this customer has had
- Remember solutions that worked before
- Adapt your approach based on the customer's history and preferences
"""

CONTEXT_PROMPT_TEMPLATE = """Customer Message: {message}

Customer History:
{customer_memory}

Previous Conversation:
{conversation_history}

Based on the customer's history and the current message, provide a helpful, personalized response. Reference specific past interactions when relevant."""

REMEMBER_PROMPT = """Store this interaction in long-term memory:

Customer ID: {customer_id}
User Input: {user_input}
Agent Response: {agent_response}
Outcome: {outcome}
Key Takeaways: {key_takeaways}"""

# Specific scenario templates
TROUBLESHOOTING_TEMPLATE = """Customer is experiencing: {issue}

Known issues from memory: {known_issues}
Solutions that worked before: {previous_solutions}

Provide a troubleshooting step-by-step guide, referencing past solutions where appropriate."""