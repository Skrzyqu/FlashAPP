# backend/app/main.py
# Odpowiedzialność: Centrum dowodzenia i API (FastAPI).
# Główny punkt wejścia. Tu definiujemy endpointy, konfigurujemy CORS i Spinamy wszystko.

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from . import crud, models, schemas, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/words", response_model=list[schemas.Flashcard])
def read_words(db: Session = Depends(get_db)):
    return crud.get_flashcards(db)

@app.post("/words", response_model=schemas.Flashcard)
def create_word(flashcard: schemas.FlashcardCreate, db: Session = Depends(get_db)):
    return crud.create_flashcard(db, flashcard)