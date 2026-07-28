from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.upload import router as upload_router
from app.routers.ask import router as ask_router

app = FastAPI(
    title="AI Resume Reviewer API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(upload_router)
app.include_router(ask_router)

@app.get("/")
def home():
    return {
        "message": "AI Resume Reviewer Backend is Running 🚀"
    }