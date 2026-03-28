// frontend/src/components/FlashcardCard.jsx
// Odpowiedzialność: Wyświetlanie pojedynczej fiszki.
// Ten komponent nie dba o bazę danych – on tylko pokazuje słówko i sprawdza wpisany tekst.

const FlashcardCard = ({ word, userAnswer, setUserAnswer, checkAnswer, result }) => {
    return (
        <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm border border-slate-700 flex flex-col gap-6">
            <h2 className="text-white text-3xl font-bold text-center">
            {word.pl}
            </h2>
            <input
                type="text"
                value={userAnswer}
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
      );
    };
   
export default FlashcardCard;