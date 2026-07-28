from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

def create_vector_store(chunks):
    vector_store = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory="db"
    )
    return vector_store


def search_resume(vector_store, query, k=5):
    results = vector_store.max_marginal_relevance_search(
        query=query,
        k=8,
        fetch_k=20
    )

    return results


def load_vector_store():
    vector_store = Chroma(
        persist_directory="db",
        embedding_function=embedding_model
    )

    return vector_store