import os
from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter(tags=["Rights assistant"])

class ChatRequest(BaseModel):
    message: str = Field(min_length=2, max_length=4000)
    language: str = "English"

class ChatResponse(BaseModel):
    category: str
    answer: str
    next_steps: list[str]
    sources: list[dict]
    disclaimer: str

def classify_issue(message: str) -> str:
    text = message.lower()
    categories = {
        "workplace": ["salary", "workplace", "employer", "harassment", "job", "wage"],
        "domestic_safety": ["violence", "threat", "abuse", "unsafe", "dowry"],
        "education": ["school", "college", "education", "scholarship"],
        "general": [],
    }
    for category, words in categories.items():
        if any(word in text for word in words):
            return category
    return "general"

def gemini_answer(message: str, language: str) -> str | None:
    key = os.getenv("GEMINI_API_KEY")
    if not key:
        return None
    try:
        from google import genai
        client = genai.Client(api_key=key)
        model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
        prompt = (
            "You are SAHAYA, a cautious civic and legal information navigator for India. "
            "Give general information in plain language, not legal advice. "
            "Do not invent statutes, sections, schemes, phone numbers, or procedures. "
            "If facts or jurisdiction are missing, ask for them. "
            "Encourage urgent help if someone is in immediate danger. "
            f"Respond in {language}. User question: {message}"
        )
        response = client.models.generate_content(model=model, contents=prompt)
        return getattr(response, "text", None)
    except Exception:
        return None

@router.post("/rights/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):
    category = classify_issue(payload.message)
    ai_text = gemini_answer(payload.message, payload.language)
    if ai_text:
        answer = ai_text
    else:
        answer = (
            "I can help you identify the type of support to look for. "
            "This demo currently uses a basic issue classifier. Please share your state, "
            "the type of issue, and whether you need information about rights, a complaint, "
            "or a support service. For legal accuracy, verify every step with an official "
            "legal services authority or qualified lawyer."
        )
    return ChatResponse(
        category=category,
        answer=answer,
        next_steps=[
            "Write down the key dates and a short description of what happened.",
            "Keep copies of relevant records in a safe place; do not share sensitive documents in this demo.",
            "Check the relevant official authority or seek qualified legal assistance."
        ],
        sources=[
            {"name": "India Code", "url": "https://www.indiacode.nic.in/"},
            {"name": "NALSA", "url": "https://nalsa.gov.in/"}
        ],
        disclaimer="General information only; not legal advice or a substitute for emergency assistance."
    )
