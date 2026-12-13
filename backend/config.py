import os
from pathlib import Path

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
BACKEND_ENV_PATH = BACKEND_DIR / ".env"
PROJECT_ENV_PATH = PROJECT_ROOT / ".env"
DEFAULT_GEMINI_MODEL = "gemini-2.5-flash"


def load_environment() -> None:
    load_dotenv(BACKEND_ENV_PATH)
    load_dotenv(PROJECT_ENV_PATH)


def get_gemini_api_key() -> str | None:
    load_environment()
    return os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")


def get_gemini_model() -> str:
    load_environment()
    model = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip()
    return model or DEFAULT_GEMINI_MODEL


def get_openweather_api_key() -> str | None:
    load_environment()
    return os.getenv("OPENWEATHER_API_KEY")


load_environment()
