
import React from 'react';
import { CoinSide } from '../types';

interface CoinProps {
  isFlipping: boolean;
  result: CoinSide | null;
}

const Coin: React.FC<CoinProps> = ({ isFlipping, result }) => {
  const coinFlipStyle = {
    transformStyle: 'preserve-3d' as const,
    transition: 'transform 1s',
  };

  const flippingStyle = {
    transform: 'rotateY(1800deg)',
  };

  const finalStyle = result === CoinSide.Tails ? { transform: 'rotateY(180deg)' } : {};

  return (
    <div className="perspective-[1000px] w-48 h-48 md:w-64 md:h-64 mb-8">
      <div
        className="relative w-full h-full"
        style={{
          ...coinFlipStyle,
          ...(isFlipping ? flippingStyle : finalStyle),
        }}
      >
        {/* Heads Side */}
        <div className="absolute w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-2xl border-8 border-yellow-700 backface-hidden">
          <span className="text-5xl md:text-7xl font-bold text-yellow-900 opacity-90">H</span>
        </div>
        {/* Tails Side */}
        <div className="absolute w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-600 shadow-2xl border-8 border-gray-700 backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
          <span className="text-5xl md:text-7xl font-bold text-gray-900 opacity-90">T</span>
        </div>
      </div>
      <style>{`
        .backface-hidden {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
};

export default Coin;
