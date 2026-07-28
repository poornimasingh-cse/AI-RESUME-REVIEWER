import os
import json

from dotenv import load_dotenv
from google import genai

# Import prompt builders
from app.prompts.prompt import (
    generate_answer as build_qa_prompt,
    generate_resume_report as build_resume_report_prompt,
)

# Load environment variables
load_dotenv()

# Read Gemini API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")

# Create Gemini Client
client = genai.Client(api_key=GEMINI_API_KEY)


# ============================================================
# Resume Question Answering (RAG)
# ============================================================

def ask_resume(context, question):
    prompt = build_qa_prompt(context, question)

    print("=" * 60)
    print("QUESTION PROMPT")
    print("=" * 60)
    print(prompt)

    response = client.models.generate_content(
        model="models/gemini-3.5-flash",
        contents=prompt,
    )

    print("=" * 60)
    print("QUESTION RESPONSE")
    print("=" * 60)
    print(response.text)

    return response.text


# ============================================================
# AI Resume Analysis
# ============================================================

def generate_resume_report(resume_text):
    prompt = build_resume_report_prompt(resume_text)

    print("=" * 60)
    print("RESUME ANALYSIS PROMPT")
    print("=" * 60)
    print(prompt)

    response = client.models.generate_content(
        model="models/gemini-3.5-flash",
        contents=prompt,
    )

    print("=" * 60)
    print("RAW GEMINI RESPONSE")
    print("=" * 60)
    print(response.text)

    try:
        text = response.text.strip()

        # Remove markdown if Gemini returns it
        if text.startswith("```json"):
            text = text.replace("```json", "")
            text = text.replace("```", "")
            text = text.strip()

        return json.loads(text)

    except Exception as e:
        print("=" * 60)
        print("JSON PARSING ERROR")
        print("=" * 60)
        print(e)
        print(response.text)

        return {
            "resume_score": 0,
            "technical_skills": [],
            "strengths": [],
            "weaknesses": [],
            "missing_skills": [],
            "ats_improvements": [],
            "overall_feedback": "Unable to analyze the resume."
        }