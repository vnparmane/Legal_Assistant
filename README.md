# Nyay AI

AI-powered legal intelligence and litigation assistant for Indian legal practitioners.

## Overview

Nyay AI ingests case documents (FIRs, charge sheets, contracts, etc.), extracts structured facts via **Google Gemini**, runs a **5-gate legal viability check** (jurisdiction, limitation, arbitration, maintainability, notices), and provides conversational AI assistance, judgment research, and legal drafting.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Tiptap |
| Backend | FastAPI (Python), SQLAlchemy async, PostgreSQL |
| AI | Google Gemini 1.5 Flash (multimodal) |
| Real-time | WebSocket |

## Getting Started

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
# Configure .env with DATABASE_URL and GEMINI_API_KEY
alembic upgrade head
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
# Configure .env with VITE_API_BASE_URL
npm run dev
```

## Data Flow

1. Upload documents → Backend extracts facts via Gemini → Case saved in DB
2. Run analysis → 5-gate legal assessment via Gemini → Results streamed via WebSocket
3. Chat, research judgments, and generate drafts from the case workspace

## Project Structure

```
backend/
  app/
    api/routes/   # REST endpoints
    core/         # Config, security
    db/models/    # SQLAlchemy models
    services/     # Gemini extraction, legal gates, storage
frontend/
  src/
    api/          # Axios API clients
    components/   # UI components
    pages/        # Dashboard, CaseWorkspace, ResearchWorkspace, DraftEditor
    stores/       # Zustand stores
```
