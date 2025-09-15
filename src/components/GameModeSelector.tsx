import React from 'react';
import { Users, Bot, ArrowLeft } from 'lucide-react';
import { GameMode, Difficulty } from '../types/game';

interface GameModeSelectorProps {
  onModeSelect: (mode: GameMode, difficulty?: Difficulty) => void;
}

const GameModeSelector: React.FC<GameModeSelectorProps> = ({ onModeSelect }) => {
  const [selectedMode, setSelectedMode] = React.useState<GameMode | null>(null);

  const handleModeSelect = (mode: GameMode) => {
    if (mode === 'friend') {
      onModeSelect(mode);
    } else {
      setSelectedMode(mode);
    }
  };

  const handleDifficultySelect = (difficulty: Difficulty) => {
    onModeSelect('computer', difficulty);
  };

  const handleBack = () => {
    setSelectedMode(null);
  };

  if (selectedMode === 'computer') {
    return (
      <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full animate-fade-in">
        <div className="absolute -top-2 -left-2 w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className="relative z-10">
          <div className="flex items-center mb-8">
            <button
              onClick={handleBack}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95 mr-4"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-white/70" />
            </button>
            <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Choose Difficulty
            </h1>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => handleDifficultySelect('easy')}
              className="w-full p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 border border-green-400/30 hover:border-green-400/50 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-green-300 mb-2">Easy</h3>
                  <p className="text-green-200/80 text-sm">AI makes random moves - perfect for beginners</p>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
              </div>
            </button>

            <button
              onClick={() => handleDifficultySelect('medium')}
              className="w-full p-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 hover:from-yellow-500/30 hover:to-orange-500/30 border border-yellow-400/30 hover:border-yellow-400/50 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-yellow-300 mb-2">Medium</h3>
                  <p className="text-yellow-200/80 text-sm">Smart AI that blocks and seeks opportunities</p>
                </div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
              </div>
            </button>

            <button
              onClick={() => handleDifficultySelect('hard')}
              className="w-full p-6 bg-gradient-to-r from-red-500/20 to-rose-500/20 hover:from-red-500/30 hover:to-rose-500/30 border border-red-400/30 hover:border-red-400/50 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-red-300 mb-2">Hard</h3>
                  <p className="text-red-200/80 text-sm">Unbeatable AI using optimal strategy</p>
                </div>
                <div className="w-3 h-3 bg-red-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full animate-fade-in">
      <div className="absolute -top-2 -left-2 w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse delay-1000"></div>
      
      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-white text-center mb-8 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent animate-slide-down">
          Tic Tac Toe
        </h1>
        
        <div className="space-y-6">
          <button
            onClick={() => handleModeSelect('friend')}
            className="w-full p-6 bg-gradient-to-r from-purple-500/20 to-blue-500/20 hover:from-purple-500/30 hover:to-blue-500/30 border border-purple-400/30 hover:border-purple-400/50 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 group"
          >
            <div className="flex items-center justify-center space-x-4">
              <Users className="w-8 h-8 text-purple-300 group-hover:text-purple-200 transition-colors duration-300" />
              <div className="text-left">
                <h3 className="text-xl font-semibold text-purple-300 group-hover:text-purple-200 transition-colors duration-300">
                  Play with a Friend
                </h3>
                <p className="text-purple-200/80 text-sm">Two players on the same device</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleModeSelect('computer')}
            className="w-full p-6 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 hover:from-emerald-500/30 hover:to-teal-500/30 border border-emerald-400/30 hover:border-emerald-400/50 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 group"
          >
            <div className="flex items-center justify-center space-x-4">
              <Bot className="w-8 h-8 text-emerald-300 group-hover:text-emerald-200 transition-colors duration-300" />
              <div className="text-left">
                <h3 className="text-xl font-semibold text-emerald-300 group-hover:text-emerald-200 transition-colors duration-300">
                  Play vs Computer
                </h3>
                <p className="text-emerald-200/80 text-sm">Challenge the AI opponent</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameModeSelector;