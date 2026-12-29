# SAHAYA – 24-hour hackathon starter

A four-member, integrated MVP scaffold:
1. `frontend/` – React UI (Member 1)
2. `backend/modules/rights_assistant/` – legal information assistant (Member 2)
3. `backend/modules/scheme_matcher/` and `action_navigator/` – scheme matching and document checklist (Member 3)
4. `backend/modules/legal_locator/` plus `backend/main.py` – legal-aid directory/map API and integration (Member 4)

## Requirements
- Python 3.10+
- Node.js 18+
- Optional Gemini API key for AI-generated explanations

## Run backend (Terminal 1)
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend: http://127.0.0.1:8000  
Swagger API docs: http://127.0.0.1:8000/docs

## Run frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Optional Gemini configuration
Copy `backend/.env.example` to `backend/.env`, add your Gemini key, and restart the backend.
Never put the key in frontend files or commit `.env`.

## Important data and legal-safety notes
- Included scheme records are illustrative demo records, not real government schemes.
- The legal-aid directory starts empty intentionally. Add only centres and contacts verified from official sources.
- The legal assistant is an information navigator, not a lawyer. It must not claim to provide legal representation or make definitive legal conclusions.
- Before a public demo, replace demo data with verified information and show the official source URL and last-checked date for every record.
- Do not upload sensitive identity documents or personal case details during the hackathon demo.

## API contract
- `POST /api/rights/chat`
- `POST /api/schemes/match`
- `GET /api/schemes`
- `POST /api/documents/analyze`
- `GET /api/legal-aid/nearby`
- `GET /api/legal-aid/districts`
- `GET /api/health`

All APIs return JSON. The frontend uses these endpoints through `src/services/api.js`.
