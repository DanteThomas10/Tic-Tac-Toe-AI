import { Player } from '../types/game';
import { checkWinner } from './gameLogic';

/**
 * AI Agent for Tic Tac Toe with three difficulty levels
 */

// Easy AI: Makes random valid moves
export const getEasyMove = (board: (Player | null)[]): number => {
  const availableMoves = board
    .map((cell, index) => cell === null ? index : null)
    .filter(index => index !== null) as number[];
  
  if (availableMoves.length === 0) return -1;
  
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  return availableMoves[randomIndex];
};

// Medium AI: Uses heuristic-based decision making
export const getMediumMove = (board: (Player | null)[], aiPlayer: Player): number => {
  const opponent = aiPlayer === 'X' ? 'O' : 'X';
  
  // Priority 1: Win if possible
  const winMove = findWinningMove(board, aiPlayer);
  if (winMove !== -1) return winMove;
  
  // Priority 2: Block opponent's winning move
  const blockMove = findWinningMove(board, opponent);
  if (blockMove !== -1) return blockMove;
  
  // Priority 3: Take center if available
  if (board[4] === null) return 4;
  
  // Priority 4: Take corners
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(pos => board[pos] === null);
  if (availableCorners.length > 0) {
    return availableCorners[Math.floor(Math.random() * availableCorners.length)];
  }
  
  // Priority 5: Take any available edge
  const edges = [1, 3, 5, 7];
  const availableEdges = edges.filter(pos => board[pos] === null);
  if (availableEdges.length > 0) {
    return availableEdges[Math.floor(Math.random() * availableEdges.length)];
  }
  
  // Fallback: Random move
  return getEasyMove(board);
};

// Hard AI: Implements minimax algorithm with optimal play
export const getHardMove = (board: (Player | null)[], aiPlayer: Player): number => {
  const opponent = aiPlayer === 'X' ? 'O' : 'X';
  let bestScore = -Infinity;
  let bestMove = -1;
  
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = aiPlayer;
      const score = minimax(board, 0, false, aiPlayer, opponent);
      board[i] = null;
      
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  
  return bestMove;
};

// Minimax algorithm implementation
const minimax = (
  board: (Player | null)[],
  depth: number,
  isMaximizing: boolean,
  aiPlayer: Player,
  opponent: Player
): number => {
  const winner = checkWinner(board);
  
  // Terminal states
  if (winner === aiPlayer) return 10 - depth;
  if (winner === opponent) return depth - 10;
  if (board.every(cell => cell !== null)) return 0;
  
  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = aiPlayer;
        const score = minimax(board, depth + 1, false, aiPlayer, opponent);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = opponent;
        const score = minimax(board, depth + 1, true, aiPlayer, opponent);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
};

// Helper function to find winning moves
const findWinningMove = (board: (Player | null)[], player: Player): number => {
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = player;
      if (checkWinner(board) === player) {
        board[i] = null;
        return i;
      }
      board[i] = null;
    }
  }
  return -1;
};

// Main AI move function that delegates to appropriate difficulty
export const getAIMove = (
  board: (Player | null)[],
  difficulty: 'easy' | 'medium' | 'hard',
  aiPlayer: Player
): number => {
  let move: number;
  
  switch (difficulty) {
    case 'easy':
      move = getEasyMove(board);
      break;
    case 'medium':
      move = getMediumMove(board, aiPlayer);
      break;
    case 'hard':
      move = getHardMove(board, aiPlayer);
      break;
    default:
      move = getEasyMove(board);
  }
  
  return move;
};