# SatyaNetra – Full-Stack MVP

This repo contains a **frontend** (React + Vite + TypeScript + Tailwind) and a **backend** (FastAPI).

## Prereqs
- Node 18+ and npm
- Python 3.10+

## Quick Start

### 1) Backend
1. Open a terminal:
   - `cd backend`
   - Create venv and install deps:
     - Linux/macOS: `python -m venv .venv && source .venv/bin/activate`
     - Windows (Powershell): `.venv\Scripts\Activate.ps1`
   - `pip install -r requirements.txt`
   - Run: `uvicorn main:app --reload --port 8000`

### 2) Frontend
1. Open a new terminal:
   - `cd frontend`
   - `npm install`
   - `npm run dev`
2. Open **http://localhost:5173** in your browser.

The UI currently uses mock data. To switch to the API, replace the mock arrays in `src/App.tsx` with `fetch(...)` calls to `http://localhost:8000/api/...` (trends, campaigns, velocity, alerts).

## Folder Structure
```
satyanetra-mvp/
├─ backend/
│  ├─ main.py
│  └─ requirements.txt
└─ frontend/
   ├─ index.html
   ├─ package.json
   ├─ postcss.config.js
   ├─ tailwind.config.ts
   ├─ tsconfig.json
   ├─ tsconfig.node.json
   ├─ vite.config.ts
   └─ src/
      ├─ App.tsx
      ├─ index.css
      └─ main.tsx
```

## Next Steps
- Wire `/api/analyze` to your pipeline (OCR, embeddings, CIB graph).
- Replace mock tables/charts with API data.
- Add Auth (JWT) and role-based access.
- Add PDF/CSV export endpoints and connect the buttons in **Reports**.

## Deploy
- Frontend: Vercel/Netlify (`npm run build`).
- Backend: Render/Fly.io/Railway (`uvicorn main:app --host 0.0.0.0 --port 8000`).
- Update CORS origins in `backend/main.py` for your deployed frontend URL.
