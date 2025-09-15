import React, { useState, useEffect } from 'react';
import GameBoard from './GameBoard';
import GameStatus from './GameStatus';
import ScoreBoard from './ScoreBoard';
import ResetButton from './ResetButton';
import GameModeSelector from './GameModeSelector';
import { Player, GameState, GameMode, Difficulty } from '../types/game';
import { checkWinner } from '../utils/gameLogic';
import { getAIMove } from '../utils/aiAgent';

const TicTacToe: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [board, setBoard] = useState<(Player | null)[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [gameState, setGameState] = useState<GameState>('playing');
  const [winner, setWinner] = useState<Player | null>(null);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [gameKey, setGameKey] = useState(0);
  const [isAIThinking, setIsAIThinking] = useState(false);

  // Check for game end conditions whenever board changes
  useEffect(() => {
    const gameWinner = checkWinner(board);
    
    if (gameWinner) {
      setWinner(gameWinner);
      setGameState('won');
      setScores(prev => ({
        ...prev,
        [gameWinner]: prev[gameWinner] + 1
      }));
      setIsAIThinking(false);
      return;
    } 
    
    if (board.every(square => square !== null)) {
      setGameState('draw');
      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));
      setIsAIThinking(false);
      return;
    }

    // Trigger AI move after human move
    if (gameMode === 'computer' && currentPlayer === 'O' && gameState === 'playing') {
      makeAIMove();
    }
  }, [board, currentPlayer, gameMode, gameState]);

  const makeAIMove = async () => {
    if (isAIThinking) return;
    
    setIsAIThinking(true);

    // Add delay for thinking animation
    setTimeout(() => {
      try {
        const availableMoves = board
          .map((cell, index) => cell === null ? index : null)
          .filter(index => index !== null) as number[];

        if (availableMoves.length === 0) {
          setIsAIThinking(false);
          return;
        }

        let aiMove: number;
        
        try {
          aiMove = getAIMove(board, difficulty, 'O');
          
          // Validate the move
          if (aiMove === -1 || board[aiMove] !== null) {
            aiMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
          }
        } catch (error) {
          aiMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        }

        // Make the move
        const newBoard = [...board];
        newBoard[aiMove] = 'O';
        
        setBoard(newBoard);
        setCurrentPlayer('X');
        setIsAIThinking(false);

      } catch (error) {
        setIsAIThinking(false);
      }
    }, 1000);
  };

  const handleModeSelect = (mode: GameMode, selectedDifficulty?: Difficulty) => {
    setGameMode(mode);
    if (selectedDifficulty) {
      setDifficulty(selectedDifficulty);
    }
    resetGame();
  };

  const handleSquareClick = (index: number) => {
    // Prevent moves if game is over, square is occupied, or AI is thinking
    if (
      gameState !== 'playing' ||
      board[index] !== null ||
      isAIThinking ||
      (gameMode === 'computer' && currentPlayer === 'O')
    ) {
      return;
    }

    // Make the human move
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    // Switch to next player
    if (gameMode === 'friend') {
      setCurrentPlayer(prev => prev === 'X' ? 'O' : 'X');
    } else if (gameMode === 'computer') {
      setCurrentPlayer('O'); // Switch to AI
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameState('playing');
    setWinner(null);
    setIsAIThinking(false);
    setGameKey(prev => prev + 1);
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
  };

  const backToMenu = () => {
    setGameMode(null);
    resetGame();
    resetScores();
  };

  // Show mode selector if no game mode is selected
  if (!gameMode) {
    return <GameModeSelector onModeSelect={handleModeSelect} />;
  }

  const getDifficultyDisplay = () => {
    if (gameMode === 'computer') {
      const difficultyColors = {
        easy: 'text-green-300',
        medium: 'text-yellow-300',
        hard: 'text-red-300'
      };
      return (
        <div className="text-center mb-4">
          <span className="text-white/60 text-sm">vs Computer - </span>
          <span className={`text-sm font-semibold capitalize ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      key={gameKey}
      className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full animate-fade-in"
    >
      <div className="absolute -top-2 -left-2 w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse delay-1000"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={backToMenu}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 text-white/70 hover:text-white/90 text-sm"
          >
            ← Menu
          </button>
          <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Tic Tac Toe
          </h1>
          <div className="w-16"></div>
        </div>
        
        {getDifficultyDisplay()}
        
        <ScoreBoard scores={scores} onResetScores={resetScores} />
        
        <GameStatus 
          currentPlayer={currentPlayer}
          gameState={gameState}
          winner={winner}
          isAIThinking={isAIThinking}
          gameMode={gameMode}
        />
        
        <GameBoard
          board={board}
          onSquareClick={handleSquareClick}
          gameState={gameState}
        />
        
        <ResetButton onReset={resetGame} />
      </div>
    </div>
  );
};

export default TicTacToe;