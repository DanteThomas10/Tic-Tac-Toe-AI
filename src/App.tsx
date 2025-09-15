import React from 'react';
import TicTacToe from './components/TicTacToe';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <TicTacToe />
    </div>
  );
}

export default App;