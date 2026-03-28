# backend/app/models.py
# Odpowiedzialność: Definicja tabel w bazie danych (SQLAlchemy Models).
# Ten plik to "projekt budowlany" Twojej bazy. Każda klasa to jedna tabela.

from sqlalchemy import Column, Integer, String
from .database import Base

class DbFlashcard(Base):
    __tablename__ = "flashcards"
    id = Column(Integer, primary_key=True, index=True)
    pl = Column(String)
    tr = Column(String)