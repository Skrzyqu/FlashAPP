# backend/app/crud.py
# Odpowiedzialność: Operacje na danych (Create, Read, Update, Delete).
# Tutaj trafia cała Twoja logika "gadania" z bazą (zapytania SQL przez SQLAlchemy).

from sqlalchemy.orm import Session
from . import models, schemas

def get_flashcards(db: Session):
    return db.query(models.DbFlashcard).all()

def create_flashcard(db: Session, flashcard: schemas.FlashcardCreate):
    db_flashcard = models.DbFlashcard(pl=flashcard.pl, tr=flashcard.tr)
    db.add(db_flashcard)
    db.commit()
    db.refresh(db_flashcard)
    return db_flashcard