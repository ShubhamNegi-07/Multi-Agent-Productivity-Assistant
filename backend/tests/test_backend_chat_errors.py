import os
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from fastapi import HTTPException
from langchain_core.messages import AIMessage, ToolMessage

from backend import config
from backend.main import ChatRequest, chat
from backend.utils.agent_runtime import (
    AgentRunResult,
    build_runtime_system_prompt,
    describe_error,
    extract_text,
    extract_tools_used,
    run_agent,
)
from backend.utils.llm import get_gemini


class GeminiConfigurationTests(unittest.TestCase):
    @patch("backend.utils.llm.ChatGoogleGenerativeAI")
    def test_gemini_api_key_is_passed_to_supported_model(self, create_model):
        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True),
            patch("backend.config.load_environment"),
        ):
            get_gemini()

        self.assertEqual(create_model.call_args.kwargs["model"], "gemini-2.5-flash")
        self.assertEqual(create_model.call_args.kwargs["api_key"], "test-key")
        self.assertEqual(create_model.call_args.kwargs["temperature"], 0.2)
        self.assertEqual(create_model.call_args.kwargs["request_timeout"], 25.0)

    @patch("backend.utils.llm.ChatGoogleGenerativeAI")
    def test_gemini_model_can_be_configured(self, create_model):
        with (
            patch.dict(
                os.environ,
                {"GEMINI_API_KEY": "test-key", "GEMINI_MODEL": "gemini-custom"},
                clear=True,
            ),
            patch("backend.config.load_environment"),
        ):
            get_gemini()

        self.assertEqual(create_model.call_args.kwargs["model"], "gemini-custom")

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
        for placeholder in ("AIzaSy_YOUR_ACTUAL_KEY_HERE", "your_gemini_key_here"):
            with self.subTest(placeholder=placeholder):
                with patch.dict(
                    os.environ,
                    {"GEMINI_API_KEY": placeholder},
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

        def build_fake_agent(current_date: str):
            self.assertRegex(current_date, r"^\d{4}-\d{2}-\d{2}$")
            return FakeAgent()

        result = run_agent(build_fake_agent, "Hi", "Test Agent")
        self.assertEqual(result.message, "Hello!")
        self.assertEqual(result.tools_used, [])
        self.assertEqual(extract_text({"messages": [{"role": "assistant", "content": "Hello!"}]}), "Hello!")

    def test_missing_assistant_reply_does_not_echo_other_messages(self):
        messages = [
            {"role": "user", "content": "private question"},
            {"type": "tool", "content": "raw result"},
            {"content": "untyped content"},
        ]
        self.assertEqual(extract_text({"messages": messages}), "No readable response generated.")

    def test_runtime_prompt_includes_date_and_shared_rules(self):
        prompt = build_runtime_system_prompt("Desk instructions", "2026-12-12")

        self.assertIn("Current date (UTC): 2026-12-12", prompt)
        self.assertIn("search_web", prompt)
        self.assertIn("do not refuse", prompt)

    def test_tool_names_are_unique_and_keep_invocation_order(self):
        result = {
            "messages": [
                {"tool_calls": [{"name": "calculate_emi"}]},
                {"type": "tool", "name": "calculate_emi"},
                {"tool_calls": [{"name": "search_web"}]},
            ]
        }

        self.assertEqual(
            extract_tools_used(result),
            ["calculate_emi", "search_web"],
        )

    def test_tool_names_are_extracted_from_langchain_messages(self):
        result = {
            "messages": [
                AIMessage(
                    content="",
                    tool_calls=[
                        {
                            "name": "search_web",
                            "args": {"query": "topic"},
                            "id": "call-1",
                            "type": "tool_call",
                        }
                    ],
                ),
                ToolMessage(
                    content="Search result",
                    name="search_web",
                    tool_call_id="call-1",
                ),
            ]
        }

        self.assertEqual(extract_tools_used(result), ["search_web"])

    def test_chat_response_contains_tools_used(self):
        def runner(prompt: str) -> AgentRunResult:
            self.assertEqual(prompt, "Calculate this.")
            return AgentRunResult(
                message="Here is the calculation.",
                tools_used=["calculate_emi", "search_web"],
            )

        with patch("backend.main.load_agent", return_value=runner):
            response = chat(ChatRequest(agent_id="finance", message="Calculate this."))

        self.assertEqual(
            response.tools_used,
            ["calculate_emi", "search_web"],
        )

    def test_chat_response_is_capped_at_twelve_thousand_characters(self):
        def runner(prompt: str) -> AgentRunResult:
            self.assertEqual(prompt, "Long answer.")
            return AgentRunResult("x" * 13_000, [])

        with patch("backend.main.load_agent", return_value=runner):
            response = chat(ChatRequest(agent_id="finance", message="Long answer."))

        self.assertEqual(len(response.message), 12_000)


if __name__ == "__main__":
    unittest.main()
