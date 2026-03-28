// frontend/src/App.jsx
// Odpowiedzialność: Zarządzanie stanem i logiką quizu.
// Główne miejsce, gdzie pobieramy dane z API i spinamy wszystko w jedną działającą aplikację.

import { useState, useEffect } from "react";
import { getWords } from "./services/api";
import FlashcardCard from "./components/FlashcardCard"; // To musi tu być!

function App(){
   const [userAnswer, setUserAnswer] = useState("");
   const [result, setResult] = useState("");
   const [currentIndex, setCurrentIndex] = useState(0);
   const [words, setWords] = useState([]);

   useEffect(() => {
     getWords().then((data) => setWords(data));
   }, []);

   const checkAnswer = () => {
     if (userAnswer.toLowerCase() === words[currentIndex].tr.toLowerCase()){
       setUserAnswer("")

       let nextIndex;
       do{
         nextIndex = Math.floor(Math.random() * words.length);
       } while (nextIndex === currentIndex && words.length > 1);

       setCurrentIndex(nextIndex);
       setResult("✅ Brawo! To jest poprawna odpowiedź.");
     } else {
       setResult("❌ Niestety błąd. Spróbuj jeszcze raz!");
     }
   }

   if (words.length === 0) {
     return (
       <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
         Ładowanie słówek z serwera...
       </div>
     );
   }

   return(
     <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
       {/* Tu używamy naszego nowego komponentu! */}
       <FlashcardCard
         word={words[currentIndex]}
         userAnswer={userAnswer}
         setUserAnswer={setUserAnswer}
         checkAnswer={checkAnswer}
         result={result}
       />
     </div>
   )
}

export default App;