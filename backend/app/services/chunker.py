from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=700,
    chunk_overlap=200
)

def chunk_resume(text: str):
    document = Document(
        page_content=text
    )

    chunks = text_splitter.split_documents([document])

    return chunks