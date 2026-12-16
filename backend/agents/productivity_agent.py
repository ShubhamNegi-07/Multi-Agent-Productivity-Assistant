"""
agents/productivity_agent.py
----------------------------
Productivity Agent â€” helps users with tasks, agendas, emails, and study plans.
"""

from langchain.agents import create_agent
from backend.tools.productivity_tool import (
    create_todo_list,
    generate_meeting_agenda,
    draft_email,
    study_plan,
)
from backend.tools.web_search_tool import search_web
from backend.utils.agent_runtime import (
    AgentRunResult,
    build_runtime_system_prompt,
    run_agent,
)
from backend.utils.llm import get_gemini


SYSTEM_PROMPT = """
You are an efficient and supportive Productivity Coach.
Help users organise their work, draft communications, and plan their time.

Guidelines:
- Use the available tools to generate structured outputs.
- For to-do lists, use create_todo_list.
- For meeting agendas, use generate_meeting_agenda.
- For email drafts, use draft_email.
- For study plans, use study_plan.
- Return the final answer in a clean, readable way.
- Do not expose raw tool metadata or internal details.
- Keep the response practical, clear, and encouraging.
- If the user's request is unclear, ask one short clarifying question.
"""


def get_productivity_agent(current_date: str | None = None):
    """Create and return the Productivity Agent."""
    llm = get_gemini()
    tools = [
        create_todo_list,
        generate_meeting_agenda,
        draft_email,
        study_plan,
        search_web,
    ]

    agent = create_agent(
        model=llm,
        tools=tools,
        system_prompt=build_runtime_system_prompt(SYSTEM_PROMPT, current_date),
    )
    return agent


def run_productivity_agent(query: str) -> AgentRunResult:
    """Run the Productivity Agent with the given user query."""
    return run_agent(get_productivity_agent, query, "Productivity Agent")
