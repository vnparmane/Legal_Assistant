import os
import google.generativeai as genai
from google.generativeai.types import HarmCategory, HarmBlockThreshold
from dotenv import load_dotenv
from schemas import CaseFile

load_dotenv()
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

MODEL_NAME = "gemini-1.5-flash"

def extract_case_data(parts: list) -> CaseFile:
    """
    Send all files (images, PDF pages, text) as multimodal parts to Gemini.
    Returns structured case file + fact‑checked factsheet.
    """
    prompt = """
    You are a meticulous legal intelligence assistant. You will receive a set of documents related to a legal case (FIR, charge sheet, contracts, notices, emails, client notes, WhatsApp screenshots, photos, etc.). Some documents may be in Indian languages – you must read and understand them natively.

    Your task:
    1. Extract all factual information and produce a structured JSON case file containing the fields: parties, dates, timeline, documents, claims, money, locations, and a factsheet.
    2. Every fact in the JSON must be **directly verifiable** from the provided documents. If a piece of information is ambiguous, incomplete, or conflicting, you must either exclude it or explicitly note the conflict and your reasoning in the factsheet.
    3. Follow these strict anti‑hallucination rules:
       - **Always cite sources**: For every fact in the timeline, claims, money, locations, etc., mention the source document and a snippet or visual description that supports it. In the factsheet, use inline citations like [FIR p.1], [WhatsApp Screenshot 2], etc.
       - **Cross‑check dates**: Compare dates across documents. If a date appears in multiple documents, confirm it. If dates conflict (e.g., FIR says 05‑01‑2024 but contract says 06‑01‑2024), flag the discrepancy in the factsheet and note which source you consider more authoritative (official documents > private messages). Do not confidently assert a single date if there is a conflict.
       - **Do not invent**: Do not add details not present in the documents. If a party's role is unclear, leave role empty or use "unknown". Do not infer relationships or events beyond what is explicitly stated.
       - **Uncertainty tags**: For any entry where confidence is not 100%, append a confidence flag like `[CONFIDENCE: LOW]` to the description or event.
    4. For the **factsheet**, write a detailed chronological report (3‑5 paragraphs) summarising the case. Use plain English, include all key facts, parties, amounts, and locations. Cite sources at the end of each sentence where applicable. If there are gaps, mention them.
    5. Dates must be in ISO format if complete (YYYY-MM-DD). If only a year or month is known, use "YYYY" or "YYYY-MM". If the date is completely unknown, use null.

    IMPORTANT: Return **only** valid JSON, with no markdown fences or extra commentary. The JSON must match exactly the required structure.
    """

    model = genai.GenerativeModel(
        MODEL_NAME,
        safety_settings={
            HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: HarmBlockThreshold.BLOCK_NONE,
            HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
        }
    )

    full_content = [prompt] + parts

    response = model.generate_content(
        full_content,
        generation_config={
            "response_mime_type": "application/json",
            "response_schema": CaseFile,
            "temperature": 0.1
        }
    )

    case_file = CaseFile.model_validate_json(response.text)
    return case_file