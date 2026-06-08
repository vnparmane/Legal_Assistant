import json
import os
import google.generativeai as genai
from dotenv import load_dotenv
from schemas import GateAnalysis

load_dotenv()
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
MODEL_NAME = "gemini-1.5-flash"

async def run_gate_analysis(case_data: dict) -> GateAnalysis:
    """
    Send the structured case file to Gemini and get a comprehensive gate analysis.
    We run the synchronous Gemini call inside a thread to keep the event loop free.
    """
    prompt = f"""
You are a senior Indian litigation lawyer. Review the structured case file below and perform a thorough 5‑Gate check. 
Return **only** a JSON object matching this structure exactly:
{{
  "gate1_jurisdiction": {{
    "territorial": "Pune / Mumbai / Delhi / other",
    "pecuniary": "value if known",
    "subject_matter": "Civil / Family / Commercial / NCLT / CAT / DRT / Consumer",
    "forum": "Recommended court",
    "confidence": "High / Medium / Low",
    "reasoning": "brief explanation"
  }},
  "gate2_limitation": {{
    "cause_of_action_date": "YYYY-MM-DD or null",
    "limitation_period": "e.g., 3 years",
    "expiry_date": "YYYY-MM-DD or null",
    "remaining_days": <number or null>,
    "is_barred": true/false,
    "condonation_required": true/false,
    "notes": "explain if condonation or other issues"
  }},
  "gate3_arbitration": {{
    "clause_found": true/false,
    "clause_text": "if found, relevant excerpt",
    "risk": "Section 8 A&C Act risk / none",
    "recommendation": "what to do"
  }},
  "gate4_maintainability": {{
    "locus_standi_ok": true/false,
    "res_judicata_risk": true/false,
    "cause_of_action_ok": true/false,
    "tribunal_exclusion": true/false,
    "warnings": ["list of potential issues"],
    "notes": "overall assessment"
  }},
  "gate5_mandatory_notices": {{
    "notice_required": true/false,
    "applicable_law": "e.g., Section 80 CPC, NI Act, MSME",
    "waiting_period": "if any",
    "complied": true/false,
    "details": "what notice is required"
  }},
  "overall_risk": "High / Medium / Low",
  "summary": "Concise 2-3 sentence summary for a lawyer"
}}

Rules:
- Only use information present in the case file. Do not invent.
- If a gate cannot be assessed due to missing data, set the relevant fields to null and add a note.
- Dates must be in YYYY-MM-DD format when known.
- All confidence tags must be honest; if data is ambiguous, use Low.
- No markdown fences, just raw JSON.

CASE FILE:
{json.dumps(case_data, indent=2, default=str)}
"""
    import asyncio
    loop = asyncio.get_running_loop()

    def _call():
        model = genai.GenerativeModel(MODEL_NAME)
        response = model.generate_content(
            prompt,
            generation_config={
                "response_mime_type": "application/json",
                "response_schema": GateAnalysis,
                "temperature": 0.1
            }
        )
        return GateAnalysis.model_validate_json(response.text)

    # Run in default thread pool executor
    gate_result = await loop.run_in_executor(None, _call)
    return gate_result