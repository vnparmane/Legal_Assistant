import uuid
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from database import async_session, get_db
from models import Case, File as FileModel
from schemas import CaseFile
from services.document_parser import prepare_file_parts
from services.gemini_extractor import extract_case_data
from services.storage import save_file

router = APIRouter(prefix="/create", tags=["create"])


async def process_case_from_disk(case_id: uuid.UUID):
    """Background task: read saved files from disk, run Gemini, update case."""
    async with async_session() as db:
        try:
            # Get file records for this case
            case = await db.get(Case, case_id)
            if not case:
                return
            # Build list of (file_record, full_path)
            file_entries = []
            for f in case.files:
                full_path = storage.get_full_path(f.stored_path)  # implement in storage.py
                file_entries.append((f, full_path))

            # Prepare parts for Gemini from disk files
            all_parts = []
            for file_record, path in file_entries:
                with open(path, "rb") as fh:
                    content = fh.read()
                parts = await prepare_file_parts(file_record.original_filename, content)
                all_parts.extend(parts)

            # Run extraction
            case_file: CaseFile = extract_case_data(all_parts)

            # Update case
            case.status = "processed"
            case.case_data = case_file.model_dump()
            await db.commit()

        except Exception as e:
            case = await db.get(Case, case_id)
            if case:
                case.status = "failed"
                case.case_data = {"error": str(e)}
                await db.commit()


@router.post("/")
async def analyze_documents(
    background_tasks: BackgroundTasks,
    files: List[UploadFile] = File(...),
    db: AsyncSession = Depends(get_db)
):
    if not files:
        raise HTTPException(status_code=400, detail="No files uploaded")

    # 1. Create case and save files to disk immediately
    case_id = uuid.uuid4()
    case = Case(id=case_id, status="pending", case_data=None)
    db.add(case)

    for file in files:
        content = await file.read()        # read in chunks? we can stream to disk if huge
        stored_path = await save_file(str(case_id), file.filename, content)
        file_record = FileModel(
            id=uuid.uuid4(),
            case_id=case_id,
            original_filename=file.filename,
            stored_path=stored_path,
            mime_type=file.content_type or "application/octet-stream",
            file_size=len(content)
        )
        db.add(file_record)

    await db.commit()

    # 2. Schedule background processing (after this response is sent)
    background_tasks.add_task(process_case_from_disk, case_id)

    # 3. Return instantly
    return {"case_id": str(case_id), "status": "pending"}

