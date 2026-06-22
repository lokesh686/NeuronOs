# NeuronOS

AI productivity operating system from the master PRD: **Next.js** frontend, **FastAPI** backend, **PostgreSQL** (with pgvector image for future RAG), **Redis** in Docker for cache/queues later.

## Prerequisites

- Node.js 20+
- Python 3.11+ (3.12 recommended; on **Python 3.14** use the flexible `requirements.txt` so wheels resolve cleanly)
- Docker Desktop **running** (for Postgres + Redis)

## 1. Start databases

```powershell
cd c:\Users\Lokesh\Downloads\projects\NeuronOs
docker compose up -d
```

## 2. Backend

```powershell
cd backend
copy .env.example .env
py -m pip install -r requirements.txt
py -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Optional: set `OPENAI_API_KEY` in `backend\.env` for live chat/planning. Without it, chat returns a setup message and the planner uses a built-in template.

## 3. Frontend

```powershell
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

Open **http://localhost:3000** — sign up, then use Dashboard, Tasks, AI Assistant, Reminders, Analytics, and Settings (AI planner).

API docs: **http://localhost:8000/docs**

## MVP scope (implemented)

- JWT email/password auth (`/api/auth/*`)
- Tasks CRUD + Kanban statuses (`/api/tasks`)
- AI chat + planner that can create tasks (`/api/ai/chat`, `/api/ai/plan`)
- Reminders CRUD (`/api/reminders`)
- Dashboard metrics (`/api/analytics/dashboard`)

Phase 2+ from the PRD (RAG, n8n, Clerk/OAuth, Celery workers) can extend this codebase.
