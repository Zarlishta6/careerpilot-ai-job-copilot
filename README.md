# CareerPilot — AI Job Application Copilot

CareerPilot is an AI-powered job application assistant that helps users understand job requirements, analyze their CVs, evaluate their suitability for a role, and generate tailored cover letters.

Built with Python, FastAPI, Next.js, and Google's Gemini API, CareerPilot uses prompt engineering and structured AI outputs to make the job application process more organized and efficient.

## Features

- **CV Upload & Extraction:** Upload PDF and DOCX CV files and extract their text.
- **AI CV Analysis:** Extract structured information, including skills, education, experience, and projects.
- **Job Description Analysis:** Identify required skills, preferred skills, responsibilities, and qualifications.
- **CV–Job Matching:** Compare a candidate's profile against job requirements.
- **Cover Letter Generation:** Generate tailored cover letters based on the CV and job description.
- **AI Validation:** Check generated cover letters for unsupported claims, missing requirements, and potential issues.

## Tech Stack

### Backend
- Python
- FastAPI
- Pydantic
- OpenAI Python SDK
- Google Gemini API
- PyPDF
- python-docx

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Three.js
- Framer Motion

### Development Tools
- Git & GitHub
- uv
- npm

## How It Works

1. Upload your CV.
2. CareerPilot extracts and analyzes your CV information.
3. Enter a job description.
4. AI analyzes the job requirements.
5. CareerPilot compares your CV with the job description.
6. Generate a tailored cover letter.
7. Validate the cover letter to identify unsupported claims and missing requirements.

## Project Structure

```text
AI-Job-Application-Copilot/
│
├── backend/
│   ├── .env.example
│   ├── ai_service.py
│   ├── main.py
│   └── schemas.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   └── components/
│   ├── package.json
│   └── ...
│
├── src/
├── .gitignore
├── .python-version
├── pyproject.toml
├── uv.lock
└── README.md
```

## Getting Started

### Prerequisites

- Python
- uv
- Node.js and npm
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Zarlishta6/careerpilot-ai-job-copilot.git
cd careerpilot-ai-job-copilot
```

### 2. Set Up the Backend

Install Python dependencies:

```bash
uv sync
```

Create a `.env` file inside the `backend` folder and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

### 3. Start the Backend

From the project root, run:

```bash
uv run uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Backend API documentation:

http://127.0.0.1:8000/docs

### 4. Set Up the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the application:

http://localhost:3000

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |

**Important:** Never upload your actual API key or `.env` file to GitHub.

## Current Status

CareerPilot's core CV analysis, job description analysis, CV–job matching, cover letter generation, and validation features have been implemented.

## Future Improvements

- Agentic AI workflows and tool calling
- Retrieval-Augmented Generation (RAG)
- More advanced job matching
- Improved validation and guardrails
- Deployment and production improvements

## Author

**Zarlishta**

GitHub: [@Zarlishta6](https://github.com/Zarlishta6)

---

*CareerPilot — Making job applications smarter with AI.*
