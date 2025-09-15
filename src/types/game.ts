export type Player = 'X' | 'O';

export type GameState = 'playing' | 'won' | 'draw';

export type GameMode = 'friend' | 'computer';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameConfig {
  mode: GameMode;
  difficulty?: Difficulty;
}