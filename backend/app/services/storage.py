import os
import shutil
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()
UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "./uploads"))

async def save_file(case_id: str, filename: str, file_bytes: bytes) -> str:
    """Save file to disk and return relative stored path."""
    case_dir = UPLOAD_DIR / str(case_id)
    case_dir.mkdir(parents=True, exist_ok=True)
    # avoid name collisions: prefix with a short uuid or timestamp
    import uuid, time
    unique_name = f"{uuid.uuid4().hex[:8]}_{filename}"
    file_path = case_dir / unique_name
    with open(file_path, "wb") as f:
        f.write(file_bytes)
    return str(file_path.relative_to(UPLOAD_DIR))