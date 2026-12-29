from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter(tags=["Document navigator"])

class DocumentRequest(BaseModel):
    required_documents: list[str] = Field(default_factory=list)
    available_documents: list[str] = Field(default_factory=list)
    scheme_name: str = "Selected scheme"

@router.post("/documents/analyze")
def analyze_documents(payload: DocumentRequest):
    available = {x.strip().casefold() for x in payload.available_documents}
    required = [x.strip() for x in payload.required_documents if x.strip()]
    present = [x for x in required if x.casefold() in available]
    missing = [x for x in required if x.casefold() not in available]
    return {
        "scheme_name": payload.scheme_name,
        "required": required,
        "available": present,
        "missing": missing,
        "completion_percent": round((len(present) / len(required)) * 100) if required else 0,
        "next_steps": [f"Check the official instructions for obtaining: {doc}" for doc in missing],
        "notice": "Document requirements must be verified against the official scheme source."
    }
