import os
from typing import Optional
import httpx

GROQ_API_KEY = os.getenv("GROQ_API_KEY", "your-groq-api-key")
GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"

class LLMService:
    """Service to handle LLM calls via Groq API"""

    def __init__(self):
        self.api_key = GROQ_API_KEY
        self.endpoint = GROQ_ENDPOINT

    async def generate(
        self,
        messages: list,
        model: str = "qwen/qwen3-32b",
        temperature: float = 0.7,
        max_tokens: int = 1000,
    ) -> Optional[dict]:
        """
        Generate a response from the Groq LLM.

        Args:
            messages: List of message dicts with role and content
            model: Groq model to use
            temperature: Response creativity (0-1)
            max_tokens: Maximum response length

        Returns:
            Parsed response or None on failure
        """
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

        payload = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }

        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    self.endpoint,
                    headers=headers,
                    json=payload,
                    timeout=30.0,
                )
                if response.status_code == 200:
                    return response.json()["choices"][0]["message"]["content"]
                else:
                    print(f"Groq API error: {response.status_code} - {response.text}")
                    return None
        except Exception as e:
            print(f"Groq API exception: {e}")
            return None

    async def generate_with_context(
        self,
        system_prompt: str,
        user_message: str,
        context: Optional[str] = None,
        model: str = "qwen/qwen3-32b",
    ) -> Optional[str]:
        """
        Generate a response with system prompt and optional context.

        Args:
            system_prompt: The system/instruction prompt
            user_message: The user's message
            context: Optional additional context (e.g., memory recall results)
            model: Groq model to use

        Returns:
            Generated response or None on failure
        """
        messages = [
            {"role": "system", "content": system_prompt},
        ]

        if context:
            messages.append({"role": "system", "content": f"Context: {context}"})

        messages.append({"role": "user", "content": user_message})

        return await self.generate(messages, model=model)