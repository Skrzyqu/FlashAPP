// frontend/src/services/api.js
// Odpowiedzialność: Komunikacja z serwerem.
// Tutaj trzymamy wszystkie zapytania (fetch) do naszego API w Pythonie.

const API_URL = "http://127.0.0.1:8000";

export const getWords = async () => {
  const response = await fetch(`${API_URL}/words`);
  return await response.json();
};
