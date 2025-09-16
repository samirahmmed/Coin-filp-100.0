
import React, { useState, useCallback } from 'react';
import { CoinSide } from './types';
import Coin from './components/Coin';
import Scoreboard from './components/Scoreboard';

const App: React.FC = () => {
  const [result, setResult] = useState<CoinSide | null>(null);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [headsCount, setHeadsCount] = useState<number>(0);
  const [tailsCount, setTailsCount] = useState<number>(0);
  const [history, setHistory] = useState<CoinSide[]>([]);
  const [buttonText, setButtonText] = useState<string>('Flip Coin');

  const handleFlip = useCallback(() => {
    if (isFlipping) return;

    setIsFlipping(true);
    setButtonText('Flipping...');

    setTimeout(() => {
      const newResult = Math.random() < 0.5 ? CoinSide.Heads : CoinSide.Tails;
      setResult(newResult);

      if (newResult === CoinSide.Heads) {
        setHeadsCount(prev => prev + 1);
      } else {
        setTailsCount(prev => prev + 1);
      }
      
      setHistory(prev => [newResult, ...prev.slice(0, 19)]); // Keep last 20 results
      setIsFlipping(false);
      setButtonText('Flip Again');
    }, 1000); // Corresponds to the animation duration
  }, [isFlipping]);
  
  const resetGame = () => {
    setResult(null);
    setIsFlipping(false);
    setHeadsCount(0);
    setTailsCount(0);
    setHistory([]);
    setButtonText('Flip Coin');
  };

  const getResultText = () => {
    if (isFlipping) return '...';
    if (result) return `It's ${result}!`;
    return 'Click to flip the coin';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 to-slate-900"></div>
      <main className="z-10 flex flex-col items-center justify-center text-center w-full">
        <header className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">
            Coin Flip
          </h1>
          <p className="text-slate-400 mt-2 text-lg">{getResultText()}</p>
        </header>

        <Coin isFlipping={isFlipping} result={result} />

        <div className="flex flex-col items-center space-y-6 w-full max-w-md">
            <button
                onClick={handleFlip}
                disabled={isFlipping}
                className="w-full max-w-xs px-8 py-4 bg-indigo-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition-all duration-300 ease-in-out disabled:bg-slate-500 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
            >
                {buttonText}
            </button>

            <Scoreboard headsCount={headsCount} tailsCount={tailsCount} history={history} />
            
            <button 
              onClick={resetGame}
              className="text-slate-400 hover:text-white transition-colors duration-200 text-sm mt-4"
            >
              Reset Game
            </button>
        </div>
      </main>
       <footer className="absolute bottom-4 text-slate-500 text-sm">
        Built with React, TypeScript, and Tailwind CSS.
      </footer>
    </div>
  );
};

export default App;
