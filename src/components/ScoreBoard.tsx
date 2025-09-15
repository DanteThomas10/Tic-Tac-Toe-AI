import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ScoreBoardProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
  onResetScores: () => void;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ scores, onResetScores }) => {
  return (
    <div className="mb-6 animate-slide-down delay-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-white/80">Score</h2>
        <button
          onClick={onResetScores}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95 group"
          aria-label="Reset scores"
        >
          <RotateCcw className="w-4 h-4 text-white/70 group-hover:text-white/90 transition-colors duration-300" />
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-gradient-to-br from-emerald-400/20 to-emerald-500/20 rounded-xl border border-emerald-400/30 backdrop-blur-sm">
          <div className="text-2xl font-bold text-emerald-300">{scores.X}</div>
          <div className="text-sm text-emerald-200/80">Player X</div>
        </div>
        
        <div className="text-center p-3 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-xl border border-blue-400/30 backdrop-blur-sm">
          <div className="text-2xl font-bold text-blue-300">{scores.draws}</div>
          <div className="text-sm text-blue-200/80">Draws</div>
        </div>
        
        <div className="text-center p-3 bg-gradient-to-br from-rose-400/20 to-rose-500/20 rounded-xl border border-rose-400/30 backdrop-blur-sm">
          <div className="text-2xl font-bold text-rose-300">{scores.O}</div>
          <div className="text-sm text-rose-200/80">Player O</div>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;