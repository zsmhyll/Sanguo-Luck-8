
import React from 'react';
import { motion } from 'motion/react';
import { CardData, Suit } from '../types';
import { SUIT_SYMBOLS, SUIT_COLORS } from '../constants';

interface CardProps {
  card?: CardData;
  isBack?: boolean;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const Card: React.FC<CardProps> = ({ card, isBack = false, onClick, className = '', disabled = false }) => {
  if (isBack) {
    return (
      <motion.div
        whileHover={!disabled ? { y: -10, scale: 1.02 } : {}}
        onClick={!disabled ? onClick : undefined}
        className={`relative w-24 h-36 sm:w-32 sm:h-48 rounded-xl chinese-pattern-blue border-4 border-slate-300 flex flex-col items-center justify-between py-4 cursor-pointer card-shadow ${className} ${disabled ? 'opacity-80 cursor-not-allowed' : ''}`}
      >
        {/* Inner Border */}
        <div className="absolute inset-1 border border-white/20 rounded-lg pointer-events-none"></div>
        
        <div className="text-white flex flex-col items-center z-10">
          <span className="font-calligraphy text-3xl sm:text-5xl [writing-mode:vertical-rl] tracking-widest">三国</span>
        </div>

        <div className="text-white/80 font-calligraphy text-lg sm:text-xl z-10">
          曹营
        </div>
      </motion.div>
    );
  }

  if (!card) return null;

  const colorClass = SUIT_COLORS[card.suit];
  const symbol = SUIT_SYMBOLS[card.suit];

  return (
    <motion.div
      layoutId={card.id}
      whileHover={!disabled ? { y: -10, scale: 1.05 } : {}}
      onClick={!disabled ? onClick : undefined}
      className={`relative w-24 h-36 sm:w-32 sm:h-48 bg-white rounded-xl border-2 border-slate-200 flex flex-col justify-between p-1.5 sm:p-3 cursor-pointer card-shadow ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className={`flex flex-col items-center leading-none w-fit ${colorClass}`}>
        <span className="text-xl sm:text-3xl font-bold">{card.rank}</span>
        <span className="text-lg sm:text-2xl">{symbol}</span>
      </div>
      
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl sm:text-6xl ${colorClass} opacity-100`}>
        {symbol}
      </div>

      <div className={`flex flex-col items-center leading-none rotate-180 w-fit self-end ${colorClass}`}>
        <span className="text-xl sm:text-3xl font-bold">{card.rank}</span>
        <span className="text-lg sm:text-2xl">{symbol}</span>
      </div>
    </motion.div>
  );
};

export default Card;
