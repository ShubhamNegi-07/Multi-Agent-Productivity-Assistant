import os
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from fastapi import HTTPException

from backend import config
from backend.main import ChatRequest, chat
from backend.utils.agent_runtime import (
    describe_error,
    extract_text,
    run_agent,
)
from backend.utils.llm import get_gemini


class GeminiConfigurationTests(unittest.TestCase):
    @patch("backend.utils.llm.ChatGoogleGenerativeAI")
    def test_gemini_api_key_is_passed_to_supported_model(self, create_model):
        with patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True):
            get_gemini()

        self.assertEqual(create_model.call_args.kwargs["model"], "gemini-3.5-flash-lite")
        self.assertEqual(create_model.call_args.kwargs["api_key"], "test-key")
        self.assertNotIn("temperature", create_model.call_args.kwargs)

    @patch("backend.utils.llm.ChatGoogleGenerativeAI")
    def test_google_api_key_is_supported_as_fallback(self, create_model):
        with (
            patch.dict(os.environ, {"GOOGLE_API_KEY": "test-key"}, clear=True),
            patch("backend.config.load_environment"),
        ):
            get_gemini()

        self.assertEqual(create_model.call_args.kwargs["api_key"], "test-key")

    def test_missing_api_key_has_actionable_configuration_error(self):
        with (
            patch.dict(os.environ, {}, clear=True),
            patch("backend.config.load_environment"),
        ):
            with self.assertRaises(EnvironmentError) as raised:
                get_gemini()

        self.assertIn("GEMINI_API_KEY or GOOGLE_API_KEY", str(raised.exception))
        self.assertIn("backend/.env", str(raised.exception))

    @patch("backend.utils.llm.ChatGoogleGenerativeAI")
    def test_example_api_key_is_rejected_before_provider_request(self, create_model):
        with patch.dict(
            os.environ,
            {"GEMINI_API_KEY": "AIzaSy_YOUR_ACTUAL_KEY_HERE"},
            clear=True,
        ):
            with self.assertRaises(EnvironmentError) as raised:
                get_gemini()

        self.assertIn("example placeholder", str(raised.exception))
        create_model.assert_not_called()

    def test_environment_loads_backend_and_root_dotenv_files(self):
        with TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            backend_directory = root / "backend"
            backend_directory.mkdir()
            backend_env = backend_directory / ".env"
            project_env = root / ".env"
            backend_env.write_text("OPENWEATHER_API_KEY=weather-key\n", encoding="utf-8")
            project_env.write_text("GEMINI_API_KEY=root-key\n", encoding="utf-8")

            with (
                patch.dict(os.environ, {}, clear=True),
                patch.object(config, "BACKEND_ENV_PATH", backend_env),
                patch.object(config, "PROJECT_ENV_PATH", project_env),
            ):
                config.load_environment()
                self.assertEqual(config.get_gemini_api_key(), "root-key")
                self.assertEqual(config.get_openweather_api_key(), "weather-key")


class ChatErrorResponseTests(unittest.TestCase):
    def test_known_provider_error_is_returned_to_client(self):
        def fail(_):
            raise RuntimeError("Gemini quota rate limit 429")

        with (
            patch("backend.main.load_agent", return_value=fail),
            patch("backend.main.logger.exception"),
        ):
            with self.assertRaises(HTTPException) as raised:
                chat(ChatRequest(agent_id="finance", message="hi"))

        self.assertEqual(raised.exception.status_code, 503)
        self.assertEqual(
            raised.exception.detail,
            "Gemini is rate-limiting or the free-tier quota is used up. "
            "Wait a minute and try again.",
        )

    def test_unrecognized_provider_error_stays_in_logs(self):
        detail = describe_error(ValueError("internal provider diagnostics"))
        self.assertNotIn("internal provider diagnostics", detail)
        self.assertIn("backend logs", detail)

    def test_api_key_failure_is_found_through_runtime_error_cause(self):
        provider_error = ValueError("API key not valid. Please pass a valid API key.")
        wrapped_error = RuntimeError("Productivity Agent failed. Generic error.")
        wrapped_error.__cause__ = provider_error

        self.assertIn("API key was rejected", describe_error(wrapped_error))

    def test_chat_does_not_return_raw_provider_payload(self):
        provider_error = ValueError(
            "400 INVALID_ARGUMENT: API key not valid. Internal provider payload."
        )
        wrapped_error = RuntimeError("Productivity Agent failed.")
        wrapped_error.__cause__ = provider_error

        def fail(_):
            raise wrapped_error

        with (
            patch("backend.main.load_agent", return_value=fail),
            patch("backend.main.logger.exception"),
        ):
            with self.assertRaises(HTTPException) as raised:
                chat(ChatRequest(agent_id="finance", message="hi"))

        self.assertIn("API key was rejected", raised.exception.detail)
        self.assertNotIn("Internal provider payload", raised.exception.detail)

    def test_greeting_without_tool_calls_returns_ai_message_text(self):
        class FakeAgent:
            def invoke(self, _):
                return {"messages": [{"role": "assistant", "content": "Hello!"}]}

        self.assertEqual(run_agent(FakeAgent, "Hi", "Test Agent"), "Hello!")
        self.assertEqual(extract_text({"messages": [{"content": "Hello!"}]}), "Hello!")


if __name__ == "__main__":
    unittest.main()
