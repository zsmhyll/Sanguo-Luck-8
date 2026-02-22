
import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw } from 'lucide-react';

interface GameOverProps {
  winner: 'player' | 'ai';
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ winner, onRestart }) => {
  const isPlayer = winner === 'player';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#f5f2ed] p-10 rounded-3xl border-8 border-yellow-600 max-w-lg w-full text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 chinese-pattern opacity-50"></div>
        
        <div className="mb-6 flex justify-center">
          <div className={`p-6 rounded-full ${isPlayer ? 'bg-yellow-100 text-yellow-600' : 'bg-slate-100 text-slate-600'}`}>
            <Trophy size={80} />
          </div>
        </div>

        <h2 className="text-5xl font-calligraphy mb-4 text-[#8b0000]">
          {isPlayer ? '大获全胜！' : '遗憾落败'}
        </h2>
        
        <p className="text-xl text-slate-600 mb-8">
          {isPlayer ? '主公英明神武，一统江山！' : '胜败乃兵家常事，请大侠重新来过。'}
        </p>

        <button
          onClick={onRestart}
          className="w-full py-4 bg-[#8b0000] text-white rounded-xl text-2xl font-bold hover:bg-[#a52a2a] transition-colors flex items-center justify-center gap-3 shadow-lg active:scale-95"
        >
          <RotateCcw size={28} />
          再战一局
        </button>
      </motion.div>
    </div>
  );
};

export default GameOver;
