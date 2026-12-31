from fastapi import FastAPI
from models import Food
from foods import foods

app = FastAPI(
    title="NutriRS API",
    version="0.1.0"
)

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.get("/")
def message_check():
    return {"message": "Welcome to NutriRS API"}

@app.get("/api/v1/foods")
def get_foods() -> list[Food]:
    return foods