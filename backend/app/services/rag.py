from app.services.embedding import (
    load_vector_store,
    search_resume
)

from app.services.llm import ask_resume as llm_ask_resume


def ask_resume(question):
    # Load vector database
    vector_store = load_vector_store()

    # Retrieve relevant chunks
    retrieved_docs = search_resume(
        vector_store,
        question
    )

    # Build context
    context = ""

    for i, doc in enumerate(retrieved_docs):
        print(f"\n========== RETRIEVED CHUNK {i+1} ==========")
        print(doc.page_content)
        context += doc.page_content + "\n\n"

    print("=" * 60)
    print("QUESTION:")
    print(question)

    print("=" * 60)
    print("CONTEXT:")
    print(context)

    print("=" * 60)

    # Ask Gemini
    answer = llm_ask_resume(
        context,
        question
    )

    print("=" * 60)
    print("FINAL ANSWER")
    print("=" * 60)
    print(answer)

    return answer