# OmniDesk

OmniDesk is a full-stack assistant that routes chat requests to eight task-focused AI desks, each equipped with domain-specific tools.

## Features

- Eight specialist desks: Weather, Travel, Finance, Planning, Career, Health, Kitchen, and Study.
- A React chat workspace backed by a FastAPI agent API.
- Specialist tools for calculations, planning, weather data, and web/reference search.
- Per-desk conversation history saved in browser local storage.
- Responsive landing page and chat interface.

## Tech stack

| Frontend | Backend |
| --- | --- |
| React 18, TypeScript, Vite | Python 3.10+, FastAPI, Uvicorn, Pydantic |
| Tailwind CSS, Radix UI, Lucide | LangChain, LangGraph, Google Gemini |
| React Markdown, remark-gfm | Requests, DDGS, python-dotenv |

## Project structure

```text
.
├── backend/
│   ├── agents/
│   ├── services/
│   ├── tests/
│   ├── tools/
│   ├── utils/
│   ├── __init__.py
│   ├── config.py
│   ├── main.py
│   ├── rendering.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── main.tsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   ├── tsconfig.json
│   └── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
```

## Setup and run

### Requirements

- Python 3.10 or newer
- Node.js 18 or newer and npm
- A Gemini API key for assistant responses
- An optional OpenWeatherMap API key for live weather data

### Configure environment

From the repository root, copy the example environment file and add your keys:

```powershell
Copy-Item .env.example .env
```

Set `GEMINI_API_KEY` in `.env`. `OPENWEATHER_API_KEY` is optional and enables live weather data. The backend also accepts `GOOGLE_API_KEY` as a fallback for `GEMINI_API_KEY`. `GEMINI_MODEL` is optional and defaults to `gemini-2.5-flash`. Keep `.env` private; it is ignored by Git.

### Run the backend

From the repository root, create and activate a virtual environment, install dependencies, and start the API:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload --port 8001
```

The API listens on `http://127.0.0.1:8001`.

### Run the frontend

In a second terminal:

```powershell
Set-Location frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). During development, Vite proxies `/api` requests to the backend on port `8001`. To use a different API host, set `VITE_API_BASE_URL` before starting the frontend.

## API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/agents` | List the specialist desks |
| `POST` | `/api/chat` | Send a message to a selected desk |

## Tests and build

Run backend tests from the repository root:

```powershell
python -m unittest discover -s backend\tests -v
python -m compileall -q backend
```

Build and type-check the frontend:

```powershell
Set-Location frontend
npm run build
```
