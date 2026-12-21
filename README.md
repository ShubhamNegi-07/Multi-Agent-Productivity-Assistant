# OmniDesk — Multi-Agent AI Productivity Workspace

[Live frontend](https://omnidesk-agents.vercel.app) · [Live API](https://omnidesk-backend-b6ax.onrender.com) · [API documentation](https://omnidesk-backend-b6ax.onrender.com/docs)

![React](https://img.shields.io/badge/React-18-087EA4) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6) ![FastAPI](https://img.shields.io/badge/FastAPI-009688) ![Gemini](https://img.shields.io/badge/Gemini-2.5_Flash-4255A4) ![Vercel](https://img.shields.io/badge/Vercel-000000) ![Render](https://img.shields.io/badge/Render-4351E8)

## Preview

![OmniDesk home page with navigation and hero section](docs/screenshots/home.png)

### Desktop workspace

![Weather Desk with the desk sidebar and suggested prompts](docs/screenshots/workspace.png)

### Mobile workspace

<img src="docs/screenshots/mobile.png" width="320" alt="Weather Desk and message composer on a phone">

## Overview & specialist desks

Choose a desk for the task at hand. Each desk pairs Gemini with a focused toolset, so a travel question can use live weather and exchange rates, while a study session can turn notes into flashcards. Each desk keeps its own conversation in the browser.

| Desk | What its tools do |
| --- | --- |
| Weather | Look up current conditions and a three-day forecast by city. |
| Travel | Estimate trip budgets, suggest transport, build checklists, and check weather or exchange rates. |
| Finance | Calculate loan payments, simple and compound interest, budget splits, and currency conversions. |
| Planning | Turn tasks into to-do lists, generate meeting agendas, and draft emails. |
| Career | Compare skills against a target role, draft outreach, and generate résumé checklists. |
| Health | Estimate BMI and calorie targets, plan workout splits, and give hydration and sleep guidance. |
| Kitchen | Scale recipes, convert kitchen measures, and generate shopping lists. |
| Study | Build flashcards and revision schedules, calculate required grades, and search reference material. |

## Architecture & data flow

```mermaid
flowchart LR
    UI["React workspace"] <--> Store["localStorage · 50 messages per desk · 2-day TTL"]
    UI -->|"GET /api/agents"| API["FastAPI"]
    UI -->|"POST /api/chat"| API
    API -->|"Selected desk + recent history"| Agent["LangChain agent · Gemini 2.5 Flash"]
    Agent <--> Tools["Desk tools · DDGS · OpenWeatherMap · Frankfurter · Wikimedia"]
    Agent -->|"Answer + tools used"| API
    API -->|"Desk, reply, tool names, elapsed time"| UI
```

The backend is stateless with respect to conversations and saves **zero chat transcripts**. The browser stores up to 50 messages per desk under `omnidesk_messages_by_desk_v1`. Storage reads and writes prune messages older than two days, and the client checks expiry again at send time. Gemini receives the current prompt and recent context. External tools receive the inputs needed for their calls.

## Tech stack

| Layer | Implementation |
| --- | --- |
| Frontend | React 18, TypeScript, Tailwind CSS, Radix UI, React Markdown, remark-gfm |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| AI & tools | LangChain, LangGraph, Google Gemini, DDGS web search, Requests-based provider clients |
| Hosting | Vercel serves the frontend bundle. Render runs the Python API. |

## Engineering & security highlights

- **Request limits.** Each backend process allows 30 chat POSTs per client address per 60 seconds and periodically removes expired client buckets. CORS preflights are excluded. Allowed origins receive CORS headers on `429` responses.
- **Bounded context.** The UI checks the 10,000-character draft limit before saving or sending. Outbound history contains up to six unexpired, non-error messages, each trimmed to its last 700 characters. FastAPI independently validates roles, lengths, and allowed fields.
- **Response handling.** The client’s 30-second timeout covers JSON body parsing. FastAPI validation errors identify the failing field. The backend’s `extract_text()` accepts only assistant/AI-authored messages when selecting reply text.
- **Rendering & navigation.** React Markdown renders GitHub Flavored Markdown without raw HTML injection. Links are restricted to HTTP(S), and images render as alt text. The Vercel SPA rewrite serves `index.html` on direct visits to client routes such as `/assistant`.

## Local development

Use Python 3.10+ and a current Node.js LTS release with npm. Start both terminals in the repository root.

### 1. Backend · PowerShell

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Set `GEMINI_API_KEY` for chat and `OPENWEATHER_API_KEY` for live weather. Save the file, then start the API in the same terminal.

```powershell
python -m uvicorn backend.main:app --reload
```

Verify the API independently of Gemini by opening the [local desk catalog](http://127.0.0.1:8000/api/agents).

### 2. Frontend · second PowerShell terminal

```powershell
Set-Location frontend
npm install
$env:VITE_API_BASE_URL = "http://127.0.0.1:8000"
npm run dev
```

Open [localhost:5173](http://localhost:5173). To keep the API URL across terminal sessions, set `VITE_API_BASE_URL=http://127.0.0.1:8000` in `frontend/.env`.

### Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Backend | Required for chat unless `GOOGLE_API_KEY` is set. |
| `GOOGLE_API_KEY` | Backend | Fallback Gemini credential. |
| `GEMINI_MODEL` | Backend | Model override. Defaults to `gemini-2.5-flash`. |
| `OPENWEATHER_API_KEY` | Backend | Required for live weather tools used by Weather and Travel. |
| `VITE_API_BASE_URL` | Frontend | Public API origin embedded at build time. Defaults to `http://127.0.0.1:8000`. |

Backend settings can come from the process environment, `backend/.env`, or the root `.env`, in that precedence order. Keep provider credentials on the backend.

**Checks.** From the root with the virtual environment active, run `python -m unittest discover -s backend/tests -v`. From `frontend/`, run `npm run build` to type-check and produce `dist/`.

## Project structure

```text
backend/
  main.py             FastAPI routes, validation, rate limiting, CORS
  config.py           Environment loading and model selection
  agents/             Eight desk definitions and their tool lists
  tools/              Callable desk tools
  services/           Search and exchange-rate provider clients
  utils/              Gemini setup and shared agent runtime
  tests/              Backend regression and service tests
  requirements.txt
frontend/
  src/main.tsx        App entry and route selection
  src/pages/          Landing page and assistant workspace
  src/components/     Chat, navigation, landing, and UI components
  src/lib/api.ts      Typed API client, timeout, and error handling
  vercel.json         SPA fallback
docs/screenshots/     README preview images
.env.example          Backend environment template
```

## Deployment notes

| Service | Configuration |
| --- | --- |
| Vercel | Set the project root to `frontend/`, build with `npm run build`, and publish `dist/`. Set `VITE_API_BASE_URL=https://omnidesk-backend-b6ax.onrender.com` before building. `frontend/vercel.json` handles client-side route refreshes. |
| Render | Use the repository root as the working directory. Build with `pip install -r backend/requirements.txt` and start with `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`. Set the backend credentials in the service environment. If the frontend domain changes, update the CORS allowlist in `backend/main.py`. |

**Cold starts.** A free Render web service spins down after 15 minutes without inbound traffic. Allow roughly a minute for it to wake. The first desk-list request can exceed the client’s 30-second timeout; retry after the API is awake. [Render free-service behavior](https://render.com/docs/free#spinning-down-on-idle)
