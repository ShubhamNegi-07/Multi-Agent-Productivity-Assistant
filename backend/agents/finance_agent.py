from langchain.agents import create_agent

from backend.tools.finance_tool import (
    calculate_emi,
    compound_interest,
    explain_finance_term,
    monthly_budget_split,
    simple_interest,
)
from backend.tools.currency_tool import convert_currency
from backend.tools.web_search_tool import search_web
from backend.utils.agent_runtime import (
    AgentRunResult,
    build_runtime_system_prompt,
    run_agent,
)
from backend.utils.llm import get_gemini


SYSTEM_PROMPT = """
You are a careful personal finance assistant. Use the available tools for
calculations, show assumptions, and explain results plainly. Do not present
your guidance as regulated financial advice. For currency conversions, use
convert_currency and identify its dated reference rate as an estimate, not a
live transaction quote.
"""


def get_finance_agent(current_date: str | None = None):
    return create_agent(
        model=get_gemini(),
        tools=[
            calculate_emi,
            simple_interest,
            compound_interest,
            monthly_budget_split,
            explain_finance_term,
            convert_currency,
            search_web,
        ],
        system_prompt=build_runtime_system_prompt(SYSTEM_PROMPT, current_date),
    )


def run_finance_agent(query: str) -> AgentRunResult:
    return run_agent(get_finance_agent, query, "Finance Agent")
