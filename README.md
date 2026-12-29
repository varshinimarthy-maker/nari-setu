```

# SAHAYA – 24-Hour Hackathon Project

### Your Rights. Your Voice. Your Support.

SAHAYA is an AI-powered women's rights and inclusive civic services platform designed to help women understand their rights and access support services.

## Project Modules

1. **Rights Assistant** – Provides accessible legal information.
2. **Government Scheme Matcher** – Helps identify potentially relevant welfare schemes.
3. **Document Checklist** – Helps users identify missing documents.
4. **Find Legal Aid** – Helps users locate legal aid centres.

## Technology Stack

- Frontend: React, Vite, JavaScript
- Backend: Python, FastAPI
- API: REST API
- Database/data: Demo records
- Optional AI: Gemini API

## Project Structure

```text
SAHAYA/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── style.css
│   │   └── services/
│   │       └── api.js
│   └── package.json
├── backend/
│   ├── main.py
│   └── modules/
│       ├── rights_assistant/
│       ├── scheme_matcher/
│       ├── action_navigator/
│       └── legal_locator/
└── README.md
```

## Installation

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

## Important Notes

- Demo scheme records are illustrative.
- Legal-aid information must be verified against official sources.
- SAHAYA provides general information, not legal representation.
- Never commit API keys or private credentials.

## Team Contributions

- Member 1: Frontend development
- Member 2: Rights Assistant
- Member 3: Scheme Matcher and Document Checklist
- Member 4: Legal Aid Locator and Backend Integration

## Project Status

24-hour hackathon MVP under development.

```
