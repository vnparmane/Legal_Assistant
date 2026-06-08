from sqlalchemy import Enum, ForeignKey, String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
import uuid
from datetime import datetime
from app.db.base import Base
from sqlalchemy.sql import func


class GateAnalysis(BaseModel):
    gate1_jurisdiction: dict = {}       # e.g., {"forum": "Commercial Court Pune", "confidence": "High"}
    gate2_limitation: dict = {}         # e.g., {"cause_of_action_date": "2023-03-15", "limitation_period": "3 years", "remaining_days": 289, "notes": ""}
    gate3_arbitration: dict = {}        # e.g., {"arbitration_clause_found": True, "risk": "Section 8 A&C Act"}
    gate4_maintainability: dict = {}    # e.g., {"warnings": ["Potential res judicata detected"], "notes": ""}
    gate5_mandatory_notices: dict = {}  # e.g., {"required": True, "details": "Section 80 CPC notice"}
    overall_risk: str = ""              # High / Medium / Low
    summary: str = ""                   # plain‑English summary