from fastapi import APIRouter, Query

router = APIRouter(tags=["Legal aid locator"])

# Add only verified centres. Empty by default to avoid displaying invented locations.
# Each record should include: name, district, address, phone, latitude, longitude,
# source_url and last_verified.
CENTRES = []

@router.get("/legal-aid/districts")
def districts():
    return {"districts": sorted({c["district"] for c in CENTRES}), "count": len(CENTRES)}

@router.get("/legal-aid/nearby")
def nearby(district: str | None = Query(default=None)):
    results = CENTRES
    if district:
        results = [c for c in CENTRES if c["district"].casefold() == district.casefold()]
    return {
        "centres": results,
        "count": len(results),
        "notice": "Only verified records should be added to the legal aid directory."
    }
