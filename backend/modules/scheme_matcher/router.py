from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter(tags=["Scheme matcher"])

# Intentionally illustrative only. Replace with researched, verified scheme records
# and include official source_url + last_verified fields before presenting as real.
DEMO_SCHEMES = [
    {
        "id": "demo-education-support",
        "name": "Demo education support record",
        "description": "Illustrative record to demonstrate the matching interface.",
        "state": "Telangana",
        "criteria": {"min_age": 17, "max_age": 30, "occupation": ["student"]},
        "documents": ["Identity proof", "Residence proof", "Education proof"],
        "source_url": "",
        "demo_only": True
    },
    {
        "id": "demo-self-employment",
        "name": "Demo self-employment support record",
        "description": "Illustrative record to demonstrate the matching interface.",
        "state": "Any",
        "criteria": {"min_age": 18, "max_age": 60, "occupation": ["self-employed", "unemployed"]},
        "documents": ["Identity proof", "Bank details", "Income information"],
        "source_url": "",
        "demo_only": True
    }
]

class Profile(BaseModel):
    age: int = Field(ge=0, le=120)
    state: str = "Telangana"
    occupation: str = "student"
    annual_income: float | None = None

@router.get("/schemes")
def list_schemes():
    return {"schemes": DEMO_SCHEMES, "notice": "Illustrative demo data only; not actual scheme recommendations."}

@router.post("/schemes/match")
def match_schemes(profile: Profile):
    matches = []
    for scheme in DEMO_SCHEMES:
        c = scheme["criteria"]
        age_ok = c["min_age"] <= profile.age <= c["max_age"]
        state_ok = c["state"] if "state" in c else True
        state_ok = scheme["state"] in ("Any", profile.state)
        occupation_ok = profile.occupation.lower() in [x.lower() for x in c["occupation"]]
        if age_ok and state_ok and occupation_ok:
            matches.append({
                "id": scheme["id"],
                "name": scheme["name"],
                "reason": "Demo rule match for age, state and occupation.",
                "documents": scheme["documents"],
                "demo_only": True,
                "source_url": scheme["source_url"]
            })
    return {
        "matches": matches,
        "profile_used": profile.model_dump(),
        "notice": "These are demo matches only. Do not treat them as real eligibility results."
    }
