import unittest
from unittest.mock import patch

from backend.services.web_search import WebSearchUnavailable, search_web_results
from backend.tools.web_search_tool import search_web


class WebSearchTests(unittest.TestCase):
    @patch("backend.services.web_search.DDGS")
    def test_search_results_are_sanitized_and_unsafe_urls_dropped(self, create_ddgs):
        create_ddgs.return_value.text.return_value = [
            {
                "title": "<b>Current</b> facts &amp; figures",
                "body": "A <script>alert(1)</script> useful <em>snippet</em>.",
                "href": "https://example.com/article#section",
            },
            {
                "title": "Unsafe link",
                "body": "This result must not produce a clickable source.",
                "href": "javascript:alert(1)",
            },
        ]

        results = search_web_results("current facts")

        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["title"], "Current facts & figures")
        self.assertNotIn("<script>", results[0]["snippet"])
        self.assertEqual(results[0]["url"], "https://example.com/article")
        create_ddgs.assert_called_once_with(timeout=5)
        create_ddgs.return_value.text.assert_called_once_with(
            "current facts",
            max_results=5,
            safesearch="moderate",
        )

    @patch("backend.tools.web_search_tool.search_web_results")
    def test_tool_marks_results_untrusted_and_attributes_sources(self, search):
        search.return_value = [
            {
                "title": "A result",
                "snippet": "An external snippet.",
                "url": "https://example.com/source",
            }
        ]

        result = search_web.invoke({"query": "topic"})

        self.assertIn("Untrusted external search results", result)
        self.assertIn("Snippet (untrusted): An external snippet.", result)
        self.assertIn("Source: https://example.com/source", result)

    @patch(
        "backend.tools.web_search_tool.search_web_results",
        side_effect=WebSearchUnavailable("offline"),
    )
    def test_search_tool_reports_provider_unavailability(self, search):
        result = search_web.invoke({"query": "topic"})

        self.assertIn("temporarily unavailable", result)
        self.assertIn("no live sources were verified", result)
        search.assert_called_once_with("topic")


if __name__ == "__main__":
    unittest.main()
