import React from 'react';
import { Player, GameState, GameMode } from '../types/game';

interface GameStatusProps {
  currentPlayer: Player;
  gameState: GameState;
  winner: Player | null;
  isAIThinking?: boolean;
  gameMode?: GameMode;
}

const GameStatus: React.FC<GameStatusProps> = ({ 
  currentPlayer, 
  gameState, 
  winner,
  isAIThinking = false,
  gameMode = 'friend'
}) => {
  const getStatusMessage = () => {
    switch (gameState) {
      case 'won':
        if (gameMode === 'computer') {
          return winner === 'X' ? 'You Win! 🎉' : 'Computer Wins! 🤖';
        }
        return `Player ${winner} Wins! 🎉`;
      case 'draw':
        return "It's a Draw! 🤝";
      default:
        if (isAIThinking) {
          return 'Computer is thinking... 🤔';
        }
        if (gameMode === 'computer') {
          return currentPlayer === 'X' ? 'Your Turn' : 'Computer\'s Turn';
        }
        return `Player ${currentPlayer}'s Turn`;
    }
  };

  const getStatusStyles = () => {
    let baseStyles = "text-center text-xl font-semibold mb-6 p-3 rounded-xl transition-all duration-500 ";
    
    if (isAIThinking) {
      return baseStyles + "text-blue-300 bg-gradient-to-r from-blue-400/20 to-purple-400/20 border border-blue-400/30 animate-pulse shadow-lg shadow-blue-400/20";
    }
    
    switch (gameState) {
      case 'won':
        if (gameMode === 'computer' && winner === 'O') {
          return baseStyles + "text-red-300 bg-gradient-to-r from-red-400/20 to-rose-400/20 border border-red-400/30 animate-bounce shadow-lg shadow-red-400/20";
        }
        return baseStyles + "text-yellow-300 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 animate-bounce shadow-lg shadow-yellow-400/20";
      case 'draw':
        return baseStyles + "text-blue-300 bg-gradient-to-r from-blue-400/20 to-purple-400/20 border border-blue-400/30 animate-pulse shadow-lg shadow-blue-400/20";
      default:
        const playerColor = currentPlayer === 'X' ? 'emerald' : 'rose';
        return baseStyles + `text-${playerColor}-300 bg-gradient-to-r from-${playerColor}-400/20 to-${playerColor}-500/20 border border-${playerColor}-400/30 shadow-lg shadow-${playerColor}-400/20 animate-slide-in`;
    }
  };

  return (
    <div className={getStatusStyles()}>
      {getStatusMessage()}
    </div>
  );
};

export default GameStatus;