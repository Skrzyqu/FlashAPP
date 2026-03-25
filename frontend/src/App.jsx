import { useState, useEffect } from "react";

function App(){
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [words, setWords] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/words")
      .then((response) => response.json())
      .then((data) => setWords(data));
  }, []);
  
  const checkAnswer = () => {
    if (userAnswer.toLowerCase() === words[currentIndex].tr.toLowerCase()){
      setUserAnswer("")
      
      let nextIndex;
      do{
        nextIndex = Math.floor(Math.random() * words.length);
      }while (nextIndex === currentIndex);

      setCurrentIndex(nextIndex);
      setResult("✅ Brawo! To jest poprawna odpowiedź.");
    }else{
      setResult("❌ Niestety błąd. Spróbuj jeszcze raz!");
    }
  }

  if (words.length === 0) {
    return <div className="text-white text-center">Ładowanie słówek z serwera...</div>;
  }
  return(
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm border border-slate-700 flex flex-col gap-6">
        <h2 className="text-white text-3xl font-bold text-center">
          {words[currentIndex].pl}
        </h2>
        <input 
          type="text"
          value = {userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyDown={(e) => {
            if(e.key === 'Enter'){
              checkAnswer();
            }
          }}
          placeholder="Wpisz tłumaczenie..."
          className="w-full text-white bg-slate-700 border-2 border-slate-600 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all text-center text-xl"
        />
        <button
          onClick={checkAnswer}
          className="w-64 self-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-900/20">
          Sprawdź
        </button>
        {result && (
          <p className={`text-center font-medium ${result.includes("Brawo") ? "text-green-400" : "text-red-400"}`}>
            {result}
          </p>
        )}
      </div>
    </div>
  )
}
export default App;