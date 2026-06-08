from fastapi import APIRouter

router = APIRouter(prefix="/cases", tags=["cases"])

@router.get("/{case_id}")
async def get_case(case_id: str):
    return {"case_id": case_id}

@router.post("/")
async def create_case():
    return {"message": "created"}