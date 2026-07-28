from app.services.vectorstore import get_retriever
from app.services.llm import llm

retriever = get_retriever()

retrieved_docs = retriever.invoke("Analyze this resume")

context = ""

for doc in retrieved_docs:
    context += doc.page_content + "\n\n"

response = llm.invoke(context)

print(response.content)