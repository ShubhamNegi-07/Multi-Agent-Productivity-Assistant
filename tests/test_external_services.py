import unittest
from unittest.mock import Mock, patch

import requests

from backend.agents import (
    career_agent,
    finance_agent,
    health_agent,
    productivity_agent,
    recipe_agent,
    study_agent,
    travel_agent,
    weather_agent,
)
from backend.services.exchange_rates import get_exchange_rate
from backend.services.reference_search import search_reference_articles
from backend.tools.currency_tool import convert_currency
from backend.tools.reference_search_tool import search_reference_material


class ExchangeRateTests(unittest.TestCase):
    def test_currency_conversion_uses_dated_reference_rate(self):
        with patch(
            "backend.tools.currency_tool.get_exchange_rate",
            return_value=(0.92, "2026-12-07"),
        ):
            result = convert_currency.invoke(
                {"amount": 100, "from_currency": "EUR", "to_currency": "USD"}
            )

        self.assertIn("100.00 EUR", result)
        self.assertIn("92.00 USD", result)
        self.assertIn("2026-12-07", result)
        self.assertIn("not a live transaction quote", result)

    def test_invalid_currency_input_does_not_call_provider(self):
        with patch("backend.tools.currency_tool.get_exchange_rate") as get_rate:
            result = convert_currency.invoke(
                {"amount": -1, "from_currency": "EUR", "to_currency": "USD"}
            )

        self.assertIn("Invalid amount", result)
        get_rate.assert_not_called()

    def test_exchange_rates_are_cached(self):
        response = Mock()
        response.json.return_value = {"rate": 1.25, "date": "2026-12-07"}
        with (
            patch("backend.services.exchange_rates._rate_cache", {}),
            patch(
                "backend.services.exchange_rates.requests.get",
                return_value=response,
            ) as get,
        ):
            first = get_exchange_rate("gbp", "usd")
            second = get_exchange_rate("GBP", "USD")

        self.assertEqual(first, (1.25, "2026-12-07"))
        self.assertEqual(second, first)
        get.assert_called_once()


class ReferenceSearchTests(unittest.TestCase):
    def test_reference_search_uses_project_user_agent(self):
        response = Mock()
        response.json.return_value = {
            "pages": [
                {
                    "title": "Climate change",
                    "key": "Climate_change",
                    "excerpt": "A <span class='searchmatch'>climate</span> topic.",
                    "description": "Long-term climate shifts",
                }
            ]
        }

        with patch(
            "backend.services.reference_search.requests.get",
            return_value=response,
        ) as get:
            pages = search_reference_articles("climate change")

        self.assertEqual(pages[0]["title"], "Climate change")
        self.assertIn("github.com/ShubhamNegi-07", get.call_args.kwargs["headers"]["User-Agent"])
        self.assertEqual(get.call_args.kwargs["params"]["limit"], 5)

    def test_reference_tool_strips_search_markup_and_cites_article(self):
        with patch(
            "backend.tools.reference_search_tool.search_reference_articles",
            return_value=[
                {
                    "title": "Climate change",
                    "key": "Climate_change",
                    "excerpt": "<span>Climate</span> change affects the climate.",
                    "description": "Long-term climate shifts",
                }
            ],
        ):
            result = search_reference_material.invoke({"query": "climate"})

        self.assertIn("Source: https://en.wikipedia.org/wiki/Climate_change", result)
        self.assertIn("Wikipedia background references", result)
        self.assertNotIn("<span>", result)

    def test_rate_limit_response_is_actionable(self):
        response = Mock()
        response.status_code = 429
        response.headers = {"Retry-After": "30"}
        error = requests.HTTPError(response=response)

        with patch(
            "backend.tools.reference_search_tool.search_reference_articles",
            side_effect=error,
        ):
            result = search_reference_material.invoke({"query": "climate"})

        self.assertIn("30 seconds", result)


class AgentIntegrationTests(unittest.TestCase):
    def test_web_search_is_registered_with_all_agents(self):
        integrations = (
            (weather_agent, weather_agent.get_weather_agent),
            (travel_agent, travel_agent.get_travel_agent),
            (finance_agent, finance_agent.get_finance_agent),
            (productivity_agent, productivity_agent.get_productivity_agent),
            (career_agent, career_agent.get_career_agent),
            (health_agent, health_agent.get_health_agent),
            (recipe_agent, recipe_agent.get_recipe_agent),
            (study_agent, study_agent.get_study_agent),
        )

        for module, factory in integrations:
            with (
                self.subTest(agent=module.__name__),
                patch.object(module, "get_gemini", return_value=Mock()),
                patch.object(module, "create_agent") as create_agent,
            ):
                factory("2026-12-12")
                registered = {
                    tool.name for tool in create_agent.call_args.kwargs["tools"]
                }
                prompt = create_agent.call_args.kwargs["system_prompt"]

                self.assertIn("search_web", registered)
                self.assertIn("Current date (UTC): 2026-12-12", prompt)
                self.assertIn("do not refuse", prompt)

    def test_specialist_tools_remain_registered(self):
        integrations = (
            (finance_agent, finance_agent.get_finance_agent, {"convert_currency"}),
            (
                travel_agent,
                travel_agent.get_travel_agent,
                {"convert_currency", "get_current_weather", "get_weather_forecast"},
            ),
            (
                career_agent,
                career_agent.get_career_agent,
                {"search_reference_material"},
            ),
            (
                study_agent,
                study_agent.get_study_agent,
                {"search_reference_material"},
            ),
        )

        for module, factory, expected_tools in integrations:
            with (
                self.subTest(agent=module.__name__),
                patch.object(module, "get_gemini", return_value=Mock()),
                patch.object(module, "create_agent") as create_agent,
            ):
                factory()
                registered = {
                    tool.name for tool in create_agent.call_args.kwargs["tools"]
                }

                self.assertTrue(expected_tools.issubset(registered))


if __name__ == "__main__":
    unittest.main()
