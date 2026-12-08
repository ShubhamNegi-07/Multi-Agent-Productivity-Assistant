"""
utils/llm.py
------------
Centralized LLM initialization for the Multi-Agent Assistant.
Loads the Gemini model once and returns it to any agent that needs it.
"""

from backend.config import get_gemini_api_key
from langchain_google_genai import ChatGoogleGenerativeAI


def get_gemini() -> ChatGoogleGenerativeAI:
    """
    Initialize and return a Gemini LLM instance.

    Returns:
        A configured ChatGoogleGenerativeAI instance.
    """
    api_key = get_gemini_api_key()
    if not api_key:
        raise EnvironmentError(
            "Gemini API key is not configured. Set GEMINI_API_KEY or GOOGLE_API_KEY "
            "in backend/.env or the project root .env file."
        )
    if any(
        placeholder in api_key.lower()
        for placeholder in ("your_actual_key", "your_api_key", "replace_me", "placeholder")
    ):
        raise EnvironmentError(
            "Gemini API key is still an example placeholder. Replace GEMINI_API_KEY "
            "in backend/.env or the project root .env with a valid Google AI Studio key."
        )

    return ChatGoogleGenerativeAI(
        model="gemini-3.5-flash-lite",
        api_key=api_key,
        convert_system_message_to_human=True,
    )
