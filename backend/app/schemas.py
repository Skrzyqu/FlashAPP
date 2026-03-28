# backend/app/schemas.py
# Odpowiedzialność: Walidacja danych (Pydantic Models).
# To są "paszporty" Twoich danych. Sprawdzają, czy do/z API płynie poprawny format JSON.

from pydantic import BaseModel

class FlashcardCreate(BaseModel):
    pl: str
    tr: str

class Flashcard(FlashcardCreate):
    id: int

    class Config:
        from_attributes = True