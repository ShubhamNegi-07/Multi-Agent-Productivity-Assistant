"""
utils/llm.py
------------
Centralized Gemini configuration for the Multi-Agent Assistant.
"""

from backend.config import get_gemini_api_key, get_gemini_model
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
        for placeholder in (
            "your_actual_key",
            "your_api_key",
            "your_gemini_key_here",
            "replace_me",
            "placeholder",
        )
    ):
        raise EnvironmentError(
            "Gemini API key is still an example placeholder. Replace GEMINI_API_KEY "
            "in backend/.env or the project root .env with a valid Google AI Studio key."
        )

    return ChatGoogleGenerativeAI(
        model=get_gemini_model(),
        api_key=api_key,
        temperature=0.2,
        request_timeout=25.0,
        convert_system_message_to_human=True,
    )
