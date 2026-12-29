from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from modules.rights_assistant.router import router as rights_router
from modules.scheme_matcher.router import router as schemes_router
from modules.action_navigator.router import router as documents_router
from modules.legal_locator.router import router as legal_aid_router

app = FastAPI(
    title="SAHAYA API",
    description="Inclusive civic services and legal rights navigator",
    version="1.0.0",
)

# For local hackathon development. Restrict this to your deployed frontend origin later.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(rights_router, prefix="/api")
app.include_router(schemes_router, prefix="/api")
app.include_router(documents_router, prefix="/api")
app.include_router(legal_aid_router, prefix="/api")


@app.get("/")
def root():
    return {"app": "SAHAYA", "status": "running", "docs": "/docs"}


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "SAHAYA API"}
