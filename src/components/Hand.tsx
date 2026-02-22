
import React from 'react';
import Card from './Card';
import { CardData, Suit } from '../types';
import { canPlayCard } from '../utils/gameLogic';

interface HandProps {
  cards: CardData[];
  isPlayer: boolean;
  onCardClick?: (card: CardData) => void;
  topCard?: CardData;
  activeSuit: Suit | null;
  isTurn: boolean;
}

const Hand: React.FC<HandProps> = ({ cards, isPlayer, onCardClick, topCard, activeSuit, isTurn }) => {
  return (
    <div className="flex justify-center items-center w-full px-4 overflow-x-auto py-8 min-h-[200px]">
      <div className="flex -space-x-4 sm:-space-x-6">
        {cards.map((card, index) => {
          const playable = isPlayer && isTurn && topCard && canPlayCard(card, topCard, activeSuit);
          return (
            <div key={card.id} style={{ zIndex: index }}>
              <Card
                card={card}
                isBack={!isPlayer}
                onClick={() => isPlayer && onCardClick?.(card)}
                disabled={isPlayer && !playable}
                className={playable ? 'ring-4 ring-yellow-400 ring-offset-2' : ''}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Hand;
