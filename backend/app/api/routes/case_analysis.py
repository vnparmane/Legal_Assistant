from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from models import Case
from services.legal_gates import run_gate_analysis

router = APIRouter(
    prefix="/cases/{case_id}/analysis",
    tags=["case-analysis"]
)

@router.get("")
async def get_case_analysis(case_id: str, db: AsyncSession = Depends(get_db)):
    """Return previously computed legal gates, or 404 if not yet analyzed."""
    case = await db.get(Case, case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    gates = case.case_data.get("legal_gates") if case.case_data else None
    if not gates:
        raise HTTPException(status_code=404, detail="Legal gates not yet computed. Use POST to trigger analysis.")
    return {
        "case_id": str(case.id),
        "status": case.status,
        "legal_gates": gates
    }

@router.post("")
async def analyze_case(case_id: str, db: AsyncSession = Depends(get_db)):
    """Run the legal gates analysis and store it in the case record."""
    case = await db.get(Case, case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    if not case.case_data:
        raise HTTPException(status_code=400, detail="Case has no structured data. Run Phase 1 first.")

    # Run the gate analysis (async)
    gate_result = await run_gate_analysis(case.case_data)

    # Update the case JSON with the gates
    updated_data = case.case_data.copy()
    updated_data["legal_gates"] = gate_result.model_dump()
    case.case_data = updated_data
    case.status = "gates_done"
    await db.commit()
    await db.refresh(case)

    return {
        "case_id": str(case.id),
        "legal_gates": gate_result.model_dump()
    }