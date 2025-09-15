import React from 'react';
import { Player } from '../types/game';

interface SquareProps {
  value: Player | null;
  onClick: () => void;
  isWinning: boolean;
  isClickable: boolean;
  index: number;
}

const Square: React.FC<SquareProps> = ({ 
  value, 
  onClick, 
  isWinning, 
  isClickable,
  index 
}) => {
  const getSquareStyles = () => {
    let baseStyles = "w-20 h-20 rounded-2xl font-bold text-3xl transition-all duration-300 border-2 backdrop-blur-sm ";
    
    baseStyles += `animate-scale-in delay-${index * 100} `;
    
    if (isWinning) {
      baseStyles += "bg-gradient-to-br from-yellow-400/30 to-orange-400/30 border-yellow-400/50 animate-pulse shadow-lg shadow-yellow-400/25 ";
    } else if (value) {
      baseStyles += "bg-white/10 border-white/30 ";
    } else if (isClickable) {
      baseStyles += "bg-white/5 border-white/20 hover:bg-white/15 hover:border-white/40 hover:scale-105 active:scale-95 cursor-pointer hover:shadow-lg ";
    } else {
      baseStyles += "bg-white/5 border-white/10 ";
    }

    return baseStyles;
  };

  const getTextStyles = () => {
    if (value === 'X') {
      return "text-emerald-400 drop-shadow-lg animate-pop-in";
    } else if (value === 'O') {
      return "text-rose-400 drop-shadow-lg animate-pop-in";
    }
    return "";
  };

  return (
    <button
      onClick={onClick}
      disabled={!isClickable}
      className={getSquareStyles()}
      aria-label={value ? `Square filled with ${value}` : `Empty square ${index + 1}`}
    >
      <span className={getTextStyles()}>
        {value}
      </span>
    </button>
  );
};

export default Square;