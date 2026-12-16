<div align="center">

```text
███╗   ███╗██╗   ██╗██╗  ████████╗██╗    █████╗  ██████╗ ███████╗███╗   ██╗████████╗
████╗ ████║██║   ██║██║  ╚══██╔══╝██║   ██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝
██╔████╔██║██║   ██║██║     ██║   ██║   ███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║
██║╚██╔╝██║██║   ██║██║     ██║   ██║   ██╔══██╗██║   ██║██╔══╝  ██║╚██╗██║   ██║
██║ ╚═╝ ██║╚██████╔╝███████╗██║   ██║   ██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║
╚═╝     ╚═╝ ╚═════╝ ╚══════╝╚═╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝
```

# OmniDesk

**A modern, decoupled SaaS workspace powered by FastAPI, LangChain, Google Gemini, and React (shadcn/ui + Tailwind CSS).**

![Python](https://img.shields.io/badge/python-3.10%2B-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-009688)
![React](https://img.shields.io/badge/React-18.x-61DAFB)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v3-38B2AC)
![LangChain](https://img.shields.io/badge/LangChain-1.x-1C3C3C)
![Gemini](https://img.shields.io/badge/LLM-Gemini-8E75B2)

[Overview](#-overview) · [Features](#-features) · [Architecture](#-architecture) · [Setup](#-setup) · [Testing](#-testing)

</div>

---

## ✨ Overview

OmniDesk is a decoupled full-stack workspace that
routes user prompts to focused AI specialists. Each specialist combines a
domain prompt with a small, testable toolset. Gemini handles reasoning and
response composition; deterministic Python tools handle calculations,
validation, planning, and external data access.

## 🚀 Features

- **Eight specialist agents** with isolated prompts and domain tools.
- **Live web search on every desk**, with dated runtime context and attributed
  sources for current or uncertain facts.
- **FastAPI orchestration API** with typed Pydantic request and response models.
- **React/Vite OmniDesk** with responsive navigation, transcript, composer,
  memory toggle, prompt suggestions, and copy actions.
- **Responsive workspace** for 320px+ mobile screens, 768px+ tablets, and
  1024px+ desktop layouts.
- **Mobile navigation drawer** with a hamburger trigger, backdrop, close action,
  agent selection, new-chat action, and context-memory toggle.
- **Adaptive chat composition** with mobile-safe spacing, rounded focus states,
  and quick-prompt cards that move from one to two to three columns.
- **Tailwind and shadcn-style design system** using a slate/indigo palette.
- **Conversation history support** with bounded context passed to agents.
- **Safe Markdown responses** with visible tool and source badges.
- **Explicit error handling** that surfaces actionable failures instead of
  silent success-shaped fallbacks.
- **Regression coverage** for rendering safety and tool input validation.

## 🧭 Specialist matrix

| Desk | Domain | Core tools |
| --- | --- | --- |
| Weather Desk | Live conditions and forecasts | `get_current_weather`, `get_weather_forecast` |
| Travel Desk | Trip planning | `estimate_trip_budget`, `suggest_transport`, `travel_checklist`, `best_time_to_visit`, `convert_currency`, shared weather tools |
| Finance Desk | Financial calculations | `calculate_emi`, `simple_interest`, `compound_interest`, `monthly_budget_split`, `convert_currency` |
| Planning Desk | Work and planning | `create_todo_list`, `generate_meeting_agenda`, `draft_email`, `study_plan` |
| Career Desk | Career development | `skill_gap_analysis`, `draft_outreach`, `resume_checklist`, `search_reference_material` |
| Health Desk | General wellness | `bmi_report`, `calorie_targets`, `workout_split`, `hydration_and_sleep` |
| Kitchen Desk | Cooking assistance | `scale_recipe`, `convert_kitchen_measure`, `cooking_times`, `shopping_list` |
| Study Desk | Revision and exams | `grade_needed`, `pomodoro_plan`, `flashcards_from_notes`, `exam_revision_plan`, `search_reference_material` |

> Health and finance responses are general informational guidance, not medical
> diagnosis or regulated financial advice.

## 🏗 Architecture

```mermaid
sequenceDiagram
    actor User
    participant UI as React/Vite OmniDesk
    participant API as FastAPI :8001
    participant Agent as Selected LangChain Agent
    participant Tool as Domain Tools
    participant Gemini as Google Gemini

    User->>UI: Enter prompt and select agent
    UI->>API: POST /api/chat with history
    API->>Agent: Route message and context
    Agent->>Tool: Execute deterministic or external tool
    Tool-->>Agent: Structured result
    Agent->>Gemini: Compose grounded response
    Gemini-->>Agent: Assistant message
    Agent-->>API: Response and elapsed time
    API-->>UI: ChatResponse JSON
    UI-->>User: Render transcript card
```

The application is split into two independently runnable services:

1. **React/Vite frontend** renders OmniDesk, loads the available
   specialists, manages local conversation state, and sends typed requests to
   the API. The desktop layout keeps the specialist navigation in a sidebar;
   screens below the `md` breakpoint use a slide-over drawer so the chat
   remains usable at 320px and wider.
2. **FastAPI backend** validates requests with Pydantic, exposes the agent
   catalog and chat route, bounds conversation context, loads the selected
   specialist, and translates runtime failures into explicit HTTP errors.
3. **Specialist agents and tools** pair each domain prompt with deterministic
   Python tools. Gemini composes the final answer while tools provide
   calculations, validation, planning, or external data access.

### Runtime flow

1. The frontend requests `GET /api/agents` and selects the first available
   specialist.
2. A user message and optional bounded history are sent to `POST /api/chat`.
3. FastAPI validates the payload and selects the requested specialist.
4. The agent uses deterministic tools for calculations and current data, and
   can search the live web for current or uncertain facts. Search snippets are
   treated as untrusted source material; Gemini composes the response with the
   current UTC date in its runtime system context.
5. The API returns the specialist metadata, response text, tools used, and
   elapsed time.
6. The frontend renders the response and retains non-error messages for the
   next request when memory is enabled.

### API contract

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/agents` | List available specialists |
| `POST` | `/api/chat` | Route a message with optional history and memory |

Example request:

```json
{
  "agent_id": "productivity",
  "message": "Create a plan for my workday",
  "history": [],
  "remember": true
}
```

## 🧰 Technology matrix

| Layer | Technologies | Responsibility |
| --- | --- | --- |
| Runtime | Python 3.10+, Node.js | Application execution |
| API | FastAPI, Uvicorn, Pydantic | HTTP boundary and validation |
| Agents | LangChain 1.x, LangGraph 1.x | Tool calling and orchestration |
| Model | Gemini via `langchain-google-genai` | Reasoning and response generation |
| Data tools | Requests, OpenWeatherMap, Frankfurter, Wikimedia, DDGS | Weather, exchange rates, references, and live web search |
| UI | React 18, TypeScript, Vite | Client application |
| Design | Tailwind CSS 3, Radix, Lucide | Styling and interaction primitives |

## 🌐 External data providers

- **Frankfurter** provides dated reference currency rates to the Finance and
  Travel desks. It requires no API key, permits commercial use, and is cached
  in-process for 30 minutes. Rates are reference values, not live transaction
  quotes; the public service has no uptime SLA.
- **Wikimedia REST API** provides background article search to Career and
  Study. It requires no API key; responses include source links for attribution.
  Requests identify this project, use a five-second timeout, and cap parallel
  searches at three. Search results are not authoritative current hiring,
  salary, or time-sensitive data; source links are included when results are
  reused.
- **OpenWeatherMap** remains the Weather desk's live-data provider and needs
  `OPENWEATHER_API_KEY`. Open-Meteo's free service is limited to non-commercial
  use, so it is not substituted into this SaaS-oriented project.
- Open Food Facts was not added: its API asks integrators to register usage and
  identify the application with a contact-email User-Agent, and its product
  database has attribution/share-alike requirements.

## 📂 Project structure

```text
Multi-Agent-Productivity-Assistant/
├── backend/
│   ├── agents/              # Eight specialist agent definitions
│   ├── tools/               # Domain-specific deterministic tools
│   │   └── web_search_tool.py
│   ├── services/            # Shared external provider integrations
│   │   └── web_search.py
│   ├── utils/
│   │   ├── agent_runtime.py # Shared invocation and error translation
│   │   └── llm.py           # Gemini initialization
│   ├── main.py              # FastAPI app and routes
│   ├── rendering.py         # Safe response rendering helper
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # Assistant, chat, navigation, and UI components
│   │   ├── lib/api.ts       # Typed API client
│   │   ├── pages/           # AssistantPage
│   │   ├── main.tsx         # React entrypoint
│   │   └── styles.css       # Tailwind directives and theme tokens
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.cjs
│   ├── tsconfig.json
│   └── vite.config.ts
├── tests/test_regressions.py
├── .env.example
├── .gitignore
└── README.md
```

## 🛠 Setup

### Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer and npm
- A Google Gemini API key
- An OpenWeatherMap API key for live weather requests

### 1. Clone the repository

```powershell
git clone https://github.com/ShubhamNegi-07/Multi-Agent-Productivity-Assistant.git
cd Multi-Agent-Productivity-Assistant
```

### 2. Configure environment variables

```powershell
Copy-Item .env.example .env
```

Set the values in the root `.env` file:

```dotenv
GEMINI_MODEL="gemini-2.5-flash"
GEMINI_API_KEY="your_gemini_api_key"
OPENWEATHER_API_KEY="your_openweathermap_key"
```

`GEMINI_MODEL` defaults to `gemini-2.5-flash`. `GEMINI_API_KEY` powers
reasoning for every specialist. `OPENWEATHER_API_KEY`
is used by the Weather and Travel agents for current conditions and forecasts;
other agents do not require it. Never commit `.env`; it is excluded by the
root `.gitignore`.

### 3. Install and run the backend

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload --port 8001
```

The API is served at `http://localhost:8001`.

### 4. Install and run the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

The Vite application is served at `http://localhost:5173`. During development,
API calls use the same-origin `/api` path and Vite proxies them to
`http://127.0.0.1:8001`. Override the API base URL only when the backend is
hosted elsewhere:

```powershell
$env:VITE_API_BASE_URL = "http://localhost:8001"
npm run dev
```

Open `http://localhost:5173` in a browser. The frontend and backend should be
running in separate terminals. If port `8001` is changed, set
`VITE_API_BASE_URL` before starting the frontend.

### Responsive behavior

| Viewport | Layout |
| --- | --- |
| 320px–767px | Full-width chat, compact header, hamburger-triggered navigation drawer, one-column prompt cards, and compact composer padding |
| 768px–1023px | Desktop-style specialist sidebar with two-column prompt cards where space allows |
| 1024px+ | Full desktop sidebar, three-column prompt cards, and expanded workspace spacing |

The page uses a minimum body width of 320px, bounded content widths, mobile
safe horizontal padding, and independently scrollable chat/sidebar regions.

## 🧪 Testing

Run the backend regression suite:

```powershell
python -m unittest discover -s tests -v
```

Compile Python modules:

```powershell
python -m compileall -q backend tests
```

Build and type-check the frontend:

```powershell
cd frontend
npm run build
```

The frontend build runs TypeScript compilation followed by a production Vite
bundle and is the quickest verification after UI or responsive-layout
changes.

Smoke-test the running services:

```powershell
Invoke-WebRequest http://localhost:8001/api/agents
Invoke-WebRequest http://localhost:5173
```

## 🔐 Security and development notes

- Keep API keys only in `.env`; do not paste secrets into source files or
  commits.
- Keep Python imports package-qualified with `backend.*`.
- Add new tools under `backend/tools/` and register them with one agent.
- Preserve regression tests when changing validation or response rendering.
- The frontend `@/*` alias resolves to `frontend/src/*`.

## 👤 Author

**ShubhamNegi-07**

- GitHub: [@ShubhamNegi-07](https://github.com/ShubhamNegi-07)
- Project: [Multi-Agent-Productivity-Assistant](https://github.com/ShubhamNegi-07/Multi-Agent-Productivity-Assistant)

<div align="center">

Made with Python, TypeScript, LangChain, Gemini, and a lot of deliberate tooling.

</div>
