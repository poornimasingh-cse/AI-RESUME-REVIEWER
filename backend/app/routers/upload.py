import shutil
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.parser import (
    extract_pdf_text,
    extract_docx_text,
)

from app.services.chunker import chunk_resume

from app.services.embedding import create_vector_store

from app.services.llm import generate_resume_report

# Create Router
router = APIRouter()

# Create uploads folder if it doesn't exist
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    try:
        # Save uploaded file
        file_location = UPLOAD_DIR / file.filename

        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract text based on file type
        if file.filename.lower().endswith(".pdf"):
            text = extract_pdf_text(file_location)

        elif file.filename.lower().endswith(".docx"):
            text = extract_docx_text(file_location)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only PDF and DOCX files are supported."
            )

        # Chunk the resume
        chunks = chunk_resume(text)
        for i, chunk in enumerate(chunks):
         print(f"\n========== CHUNK {i} ==========")
         print(chunk.page_content)

        # Create vector database
        create_vector_store(chunks)

        # Generate AI Resume Report
        report = generate_resume_report(text)

        # Return report
        return report

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )