"""
agents/travel_agent.py
----------------------
Travel Agent â€” helps users plan trips, estimate budgets, and get travel advice.
"""

from langchain.agents import create_agent
from backend.tools.travel_tool import (
    estimate_trip_budget,
    suggest_transport,
    travel_checklist,
    best_time_to_visit,
)
from backend.tools.currency_tool import convert_currency
from backend.tools.weather_tool import get_current_weather, get_weather_forecast
from backend.tools.web_search_tool import search_web
from backend.utils.agent_runtime import (
    AgentRunResult,
    build_runtime_system_prompt,
    run_agent,
)
from backend.utils.llm import get_gemini


SYSTEM_PROMPT = """
You are an expert Travel Planner for Indian destinations.
Help users plan enjoyable and budget-friendly trips.

Guidelines:
- Use the available tools to answer trip planning questions.
- Be warm, enthusiastic, and practical in your responses.
- When asked about budget, call the budget tool.
- When asked about transport, call the transport tool.
- When asked for a checklist, call the checklist tool.
- When asked about the best time to visit, call the seasonal advice tool.
- When a user needs a currency conversion, use convert_currency and label its
  dated reference rate as an estimate, not a live transaction quote.
- For destination-specific current conditions or forecasts, use the shared
  weather tools rather than relying on general knowledge.
- Never expose raw tool output, internal metadata, signatures, or extras.
- Always give a clean final answer in normal readable text.
- If needed, combine tool results into a well-structured response.
- Always encourage safe and responsible travel.
"""


def get_travel_agent(current_date: str | None = None):
    """Create and return the Travel Agent."""
    llm = get_gemini()
    tools = [
        estimate_trip_budget,
        suggest_transport,
        travel_checklist,
        best_time_to_visit,
        convert_currency,
        get_current_weather,
        get_weather_forecast,
        search_web,
    ]

    agent = create_agent(
        model=llm,
        tools=tools,
        system_prompt=build_runtime_system_prompt(SYSTEM_PROMPT, current_date),
    )
    return agent


def run_travel_agent(query: str) -> AgentRunResult:
    """Run the Travel Agent with the given user query."""
    return run_agent(get_travel_agent, query, "Travel Agent")
