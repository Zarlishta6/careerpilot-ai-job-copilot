from backend.ai_service import (
    analyze_cv,
    analyze_job_description,
    match_cv_with_job,
    generate_cover_letter,
    validate_cover_letter,
)

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
from docx import Document
from io import BytesIO

app = FastAPI(title="CareerPilot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerPilot API!",
        "status": "Backend is running"
    }


@app.get("/test")
def test_connection():
    return {
        "message": "Frontend and backend are ready to connect!",
        "connected": True
    }


@app.post("/upload-cv")
async def upload_cv(file: UploadFile = File(...)):
    filename = file.filename or ""
    extension = filename.split(".")[-1].lower()

    if extension not in ["pdf", "docx"]:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported."
        )

    content = await file.read()

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File size must not exceed 5 MB."
        )

    try:
        if extension == "pdf":
            pdf = PdfReader(BytesIO(content))
            extracted_text = "\n".join(
                page.extract_text() or "" for page in pdf.pages
            )
        else:
            document = Document(BytesIO(content))
            extracted_text = "\n".join(
                paragraph.text for paragraph in document.paragraphs
            )

        if not extracted_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in the CV."
            )

        return {
            "filename": filename,
            "message": "CV uploaded and text extracted successfully!",
            "extracted_text": extracted_text
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read this file. Please upload a valid PDF or DOCX."
        )


@app.post("/analyze-cv")
async def analyze_uploaded_cv(file: UploadFile = File(...)):
    filename = file.filename or ""
    extension = filename.split(".")[-1].lower()

    if extension not in ["pdf", "docx"]:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported."
        )

    content = await file.read()

    try:
        if extension == "pdf":
            pdf = PdfReader(BytesIO(content))
            cv_text = "\n".join(
                page.extract_text() or "" for page in pdf.pages
            )
        else:
            document = Document(BytesIO(content))
            cv_text = "\n".join(
                paragraph.text for paragraph in document.paragraphs
            )

        if not cv_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in the CV."
            )

        profile = analyze_cv(cv_text)

        return {
            "message": "CV analyzed successfully!",
            "profile": profile
        }

    except HTTPException:
        raise

    except Exception as error:
        print("GEMINI ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


@app.post("/analyze-job")
async def analyze_job(job_description: str):
    if not job_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Job description cannot be empty."
        )

    try:
        profile = analyze_job_description(job_description)

        return {
            "message": "Job description analyzed successfully!",
            "profile": profile
        }

    except Exception as error:
        print("JOB ANALYSIS ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=f"Job Analysis Error: {repr(error)}"
        )



@app.post("/match-cv-job")
async def match_cv_job(cv_profile: dict, job_profile: dict):
    if not cv_profile or not job_profile:
        raise HTTPException(
            status_code=400,
            detail="Both CV profile and job profile are required."
        )

    try:
        result = match_cv_with_job(cv_profile, job_profile)

        return {
            "message": "CV and job matched successfully!",
            "match": result
        }

    except Exception as error:
        print("MATCHING ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=f"Matching Error: {repr(error)}"
        )


@app.post("/generate-cover-letter")
async def create_cover_letter(cv_profile: dict, job_profile: dict):
    if not cv_profile or not job_profile:
        raise HTTPException(
            status_code=400,
            detail="Both CV profile and job profile are required."
        )

    try:
        result = generate_cover_letter(cv_profile, job_profile)

        return {
            "message": "Cover letter generated successfully!",
            "cover_letter": result["cover_letter"]
        }

    except Exception as error:
        print("COVER LETTER ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=f"Cover Letter Error: {repr(error)}"
        )


@app.post("/validate-cover-letter")
async def check_cover_letter(
    cv_profile: dict,
    job_profile: dict,
    cover_letter: str
):
    if not cv_profile or not job_profile or not cover_letter.strip():
        raise HTTPException(
            status_code=400,
            detail="CV profile, job profile, and cover letter are required."
        )

    try:
        result = validate_cover_letter(
            cv_profile,
            job_profile,
            cover_letter
        )

        return {
            "message": "Cover letter validation completed!",
            "validation": result
        }

    except Exception as error:
        print("VALIDATION ERROR:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=f"Validation Error: {repr(error)}"
        )
