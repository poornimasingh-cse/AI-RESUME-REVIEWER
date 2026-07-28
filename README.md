# AI Resume Reviewer

An AI-powered Resume Reviewer that analyzes resumes using Retrieval-Augmented Generation (RAG) and Large Language Models (LLMs). The application extracts resume content, creates semantic embeddings, retrieves relevant information, and answers user queries about the resume.

---

## Features

- Upload PDF and DOCX resumes
- Resume text extraction
- Semantic chunking
- Vector database using ChromaDB
- HuggingFace sentence embeddings
- AI-powered question answering
- FastAPI backend
- React frontend
- Modern responsive UI

---

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- FastAPI
- Python

### AI
- LangChain
- ChromaDB
- HuggingFace Embeddings
- Google Gemini API

### Parsing
- PyMuPDF
- python-docx

---

## Project Architecture

```
Frontend
     │
     ▼
FastAPI Backend
     │
     ▼
Resume Parser
     │
     ▼
Chunking
     │
     ▼
Embeddings
     │
     ▼
ChromaDB
     │
     ▼
Gemini LLM
     │
     ▼
Generated Answer
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/AI-Resume-Reviewer.git
```

### Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
```

Windows

```bash
.venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run server

```bash
uvicorn app.main:app --reload
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside backend.

```
GOOGLE_API_KEY=YOUR_API_KEY
```

---

## Future Improvements

- ATS Resume Score
- Resume Suggestions
- Multi Resume Comparison
- Authentication
- Deployment
- Download AI Feedback Report

---

## Author

Poornima Singh
