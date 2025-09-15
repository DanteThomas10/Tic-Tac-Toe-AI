import React from 'react';
import Square from './Square';
import { Player, GameState } from '../types/game';
import { getWinningLine } from '../utils/gameLogic';

interface GameBoardProps {
  board: (Player | null)[];
  onSquareClick: (index: number) => void;
  gameState: GameState;
}

const GameBoard: React.FC<GameBoardProps> = ({ 
  board, 
  onSquareClick, 
  gameState 
}) => {
  const winningLine = getWinningLine(board);

  return (
    <div className="grid grid-cols-3 gap-3 mb-6 p-4 bg-white/5 rounded-2xl backdrop-blur-sm animate-slide-up">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine?.includes(index) || false}
          isClickable={gameState === 'playing' && value === null}
          index={index}
        />
      ))}
    </div>
  );
};

export default GameBoard;