
import React from 'react';
import { motion } from 'motion/react';
import { Suit } from '../types';
import { SUIT_SYMBOLS, SUIT_COLORS, SUIT_LABELS } from '../constants';

interface SuitSelectorProps {
  onSelect: (suit: Suit) => void;
}

const SuitSelector: React.FC<SuitSelectorProps> = ({ onSelect }) => {
  const suits: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#f5f2ed] p-8 rounded-3xl border-4 border-yellow-600 max-w-md w-full text-center shadow-2xl"
      >
        <h2 className="text-3xl font-calligraphy mb-6 text-[#8b0000]">请选择一个新的花色</h2>
        <div className="grid grid-cols-2 gap-4">
          {suits.map((suit) => (
            <button
              key={suit}
              onClick={() => onSelect(suit)}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-slate-200 hover:border-yellow-500 hover:bg-yellow-50 transition-all group`}
            >
              <span className={`text-6xl mb-2 ${SUIT_COLORS[suit]} group-hover:scale-110 transition-transform`}>
                {SUIT_SYMBOLS[suit]}
              </span>
              <span className="text-xl font-bold text-slate-700">{SUIT_LABELS[suit]}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SuitSelector;
