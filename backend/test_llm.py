from app.services.llm import generate_answer

context = """
Skills:
Python
C++
React
MongoDB

Experience:
2 years Backend Developer
"""

question = "What are the candidate's skills?"

answer = generate_answer(context, question)

print(answer)