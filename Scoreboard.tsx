
import React from 'react';
import { CoinSide } from '../types';

interface ScoreboardProps {
  headsCount: number;
  tailsCount: number;
  history: CoinSide[];
}

const Scoreboard: React.FC<ScoreboardProps> = ({ headsCount, tailsCount, history }) => {
  return (
    <div className="w-full max-w-md bg-slate-800 bg-opacity-50 rounded-lg p-6 shadow-lg backdrop-blur-sm">
      <div className="flex justify-around items-center text-center mb-6">
        <div>
          <h3 className="text-xl font-semibold text-yellow-400 tracking-wider">HEADS</h3>
          <p className="text-4xl font-bold text-white">{headsCount}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-400 tracking-wider">TAILS</h3>
          <p className="text-4xl font-bold text-white">{tailsCount}</p>
        </div>
      </div>
      <div>
        <h4 className="text-lg font-medium text-center text-slate-300 mb-2">History</h4>
        <div className="flex flex-wrap justify-center gap-2 h-16 overflow-y-auto p-2 rounded-md bg-slate-900/50">
          {history.length === 0 ? (
            <span className="text-slate-400">No flips yet...</span>
          ) : (
            history.map((side, index) => (
              <span
                key={index}
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold
                  ${side === CoinSide.Heads ? 'bg-yellow-500 text-yellow-900' : 'bg-gray-500 text-gray-900'}`}
              >
                {side === CoinSide.Heads ? 'H' : 'T'}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
