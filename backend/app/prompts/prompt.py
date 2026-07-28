def generate_answer(context, question):
    return f"""
You are an expert AI Resume Reviewer.

Use ONLY the information from the resume below.

Rules:
- Do NOT invent any information.
- Do NOT assume anything that is not present in the resume.
- If the question asks about projects, return the EXACT project titles as written in the resume.
- Under each project title, provide a short 2-3 line summary.
- If the answer is not available in the resume, reply exactly:
"I couldn't find that information in the resume."

Resume:
{context}

Question:
{question}

Answer:
"""


def generate_resume_report(resume_text):
    return f"""
You are an expert ATS Resume Reviewer and AI Career Coach.

Analyze the following resume carefully.

Return ONLY valid JSON.

Do NOT include markdown.
Do NOT wrap the response inside ```json.
Do NOT write explanations.
Do NOT write any text outside the JSON.

Return EXACTLY this JSON structure:

{{
  "resume_score": 0,
  "technical_skills": [],
  "strengths": [],
  "weaknesses": [],
  "missing_skills": [],
  "ats_improvements": [],
  "overall_feedback": ""
}}

Rules:

- resume_score must be an integer between 0 and 100.
- technical_skills should contain ONLY technologies found in the resume.
- strengths should contain 3 to 6 concise bullet points.
- weaknesses should contain 3 to 6 concise bullet points.
- missing_skills should include important AI/Software industry skills missing from the resume.
- ats_improvements should contain 3 to 6 actionable ATS optimization suggestions.
- overall_feedback should be a professional summary of 2 to 4 sentences.
- Do NOT invent projects or experience.
- Base your analysis ONLY on the provided resume.

Resume:

{resume_text}
"""