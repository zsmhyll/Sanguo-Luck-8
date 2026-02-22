
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Info } from 'lucide-react';
import { CardData, GameState, Suit, Turn } from './types';
import { createDeck, canPlayCard, shuffle } from './utils/gameLogic';
import { SUIT_SYMBOLS, SUIT_COLORS, SUIT_LABELS } from './constants';
import Hand from './components/Hand';
import Card from './components/Card';
import Intro from './components/Intro';
import SuitSelector from './components/SuitSelector';
import GameOver from './components/GameOver';

const INITIAL_HAND_SIZE = 8;

export default function App() {
  const [state, setState] = useState<GameState>({
    deck: [],
    playerHand: [],
    aiHand: [],
    discardPile: [],
    currentTurn: 'player',
    status: 'intro',
    winner: null,
    activeSuit: null,
  });

  const [message, setMessage] = useState<string>('欢迎来到三国风云！');

  // Initialize Game
  const startGame = () => {
    const deck = createDeck();
    const playerHand = deck.splice(0, INITIAL_HAND_SIZE);
    const aiHand = deck.splice(0, INITIAL_HAND_SIZE);
    const discardPile = [deck.pop()!];

    setState({
      deck,
      playerHand,
      aiHand,
      discardPile,
      currentTurn: 'player',
      status: 'playing',
      winner: null,
      activeSuit: null,
    });
    setMessage('你的回合，请出牌。');
  };

  // Check Win Condition
  const checkWin = useCallback((hand: CardData[], turn: Turn) => {
    if (hand.length === 0) {
      setState(prev => ({ ...prev, status: 'game_over', winner: turn }));
      return true;
    }
    return false;
  }, []);

  // Handle Play Card
  const playCard = (card: CardData, turn: Turn) => {
    const topCard = state.discardPile[state.discardPile.length - 1];
    
    if (!canPlayCard(card, topCard, state.activeSuit)) return;

    const isEight = card.rank === '8';
    
    setState(prev => {
      const handKey = turn === 'player' ? 'playerHand' : 'aiHand';
      const newHand = prev[handKey].filter(c => c.id !== card.id);
      const newDiscardPile = [...prev.discardPile, card];
      
      // If it's an 8, we need to choose a suit (if player) or AI chooses
      if (isEight) {
        if (turn === 'player') {
          return {
            ...prev,
            [handKey]: newHand,
            discardPile: newDiscardPile,
            status: 'choosing_suit',
          };
        } else {
          // AI chooses a suit (simple logic: most frequent suit in hand)
          const suitCounts: Record<Suit, number> = { hearts: 0, diamonds: 0, clubs: 0, spades: 0 };
          newHand.forEach(c => suitCounts[c.suit]++);
          const bestSuit = (Object.keys(suitCounts) as Suit[]).reduce((a, b) => suitCounts[a] > suitCounts[b] ? a : b);
          
          return {
            ...prev,
            [handKey]: newHand,
            discardPile: newDiscardPile,
            activeSuit: bestSuit,
            currentTurn: 'player',
          };
        }
      }

      return {
        ...prev,
        [handKey]: newHand,
        discardPile: newDiscardPile,
        activeSuit: null,
        currentTurn: turn === 'player' ? 'ai' : 'player',
      };
    });

    if (isEight && turn === 'ai') {
      setMessage(`AI 打出了 8！指定花色为 ${SUIT_LABELS[state.activeSuit || 'hearts']}`);
    } else if (!isEight) {
      setMessage(turn === 'player' ? 'AI 的回合...' : '你的回合，请出牌。');
    }

    checkWin(turn === 'player' ? state.playerHand.filter(c => c.id !== card.id) : state.aiHand.filter(c => c.id !== card.id), turn);
  };

  // Handle Draw Card
  const drawCard = (turn: Turn) => {
    if (state.deck.length === 0) {
      // If deck is empty, reshuffle discard pile (except top card)
      if (state.discardPile.length <= 1) {
        setMessage('摸牌堆已空，跳过回合。');
        setState(prev => ({ ...prev, currentTurn: turn === 'player' ? 'ai' : 'player' }));
        return;
      }
      
      const topCard = state.discardPile[state.discardPile.length - 1];
      const newDeck = shuffle(state.discardPile.slice(0, -1));
      setState(prev => ({
        ...prev,
        deck: newDeck,
        discardPile: [topCard],
      }));
      return;
    }

    setState(prev => {
      const newDeck = [...prev.deck];
      const drawnCard = newDeck.pop()!;
      const handKey = turn === 'player' ? 'playerHand' : 'aiHand';
      const newHand = [...prev[handKey], drawnCard];
      
      return {
        ...prev,
        deck: newDeck,
        [handKey]: newHand,
        currentTurn: turn === 'player' ? 'ai' : 'player',
      };
    });

    setMessage(turn === 'player' ? '你摸了一张牌。AI 的回合...' : 'AI 摸了一张牌。你的回合...');
  };

  // AI Turn Logic
  useEffect(() => {
    if (state.status === 'playing' && state.currentTurn === 'ai') {
      const timer = setTimeout(() => {
        const topCard = state.discardPile[state.discardPile.length - 1];
        const playableCard = state.aiHand.find(c => canPlayCard(c, topCard, state.activeSuit));

        if (playableCard) {
          playCard(playableCard, 'ai');
        } else {
          drawCard('ai');
        }
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state.currentTurn, state.status, state.aiHand, state.discardPile, state.activeSuit]);

  const handleSuitSelect = (suit: Suit) => {
    setState(prev => ({
      ...prev,
      activeSuit: suit,
      status: 'playing',
      currentTurn: 'ai',
    }));
    setMessage(`你指定了花色：${SUIT_LABELS[suit]}。AI 的回合...`);
  };

  if (state.status === 'intro') return <Intro onStart={startGame} />;

  const topCard = state.discardPile[state.discardPile.length - 1];

  return (
    <div className="h-screen w-full flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none chinese-pattern"></div>

      {/* Header / Info */}
      <div className="p-4 flex justify-between items-center bg-white/50 backdrop-blur-sm border-b border-slate-200 z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#8b0000] rounded-full flex items-center justify-center text-white font-calligraphy text-xl">
            运
          </div>
          <h1 className="font-calligraphy text-2xl text-[#8b0000] hidden sm:block">幸运 8 点</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="px-4 py-1 bg-white rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
            <span className="text-sm text-slate-500">摸牌堆:</span>
            <span className="font-bold text-[#8b0000]">{state.deck.length}</span>
          </div>
          <div className={`px-4 py-1 rounded-full border shadow-sm transition-colors ${state.currentTurn === 'player' ? 'bg-yellow-100 border-yellow-300 text-yellow-800' : 'bg-slate-100 border-slate-300 text-slate-600'}`}>
            <span className="font-bold">{state.currentTurn === 'player' ? '你的回合' : 'AI 回合'}</span>
          </div>
        </div>
      </div>

      {/* Main Board */}
      <div className="flex-1 flex flex-col justify-between py-4 relative">
        
        {/* AI Hand */}
        <div className="relative">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-4 py-0.5 rounded-full text-[10px] sm:text-xs uppercase tracking-widest z-20 flex items-center gap-2">
            <span>敌军手牌</span>
            <span className="bg-white/20 px-1.5 rounded ml-1">{state.aiHand.length}</span>
          </div>
          <Hand 
            cards={state.aiHand} 
            isPlayer={false} 
            activeSuit={state.activeSuit}
            isTurn={state.currentTurn === 'ai'}
          />
        </div>

        {/* Center Area: Draw & Discard */}
        <div className="flex justify-center items-center gap-8 sm:gap-16 my-4">
          {/* Draw Pile */}
          <div className="relative group">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-slate-400 text-[10px] sm:text-xs font-bold whitespace-nowrap flex flex-col items-center">
              <span>摸牌堆</span>
            </div>
            <Card 
              isBack 
              onClick={() => state.currentTurn === 'player' && drawCard('player')}
              disabled={state.currentTurn !== 'player'}
              className={state.currentTurn === 'player' ? 'hover:ring-4 ring-yellow-400' : ''}
            />
            {state.deck.length > 1 && (
              <div className="absolute -bottom-1 -right-1 w-full h-full rounded-xl chinese-pattern-blue border-4 border-slate-400 -z-10 translate-x-1 translate-y-1"></div>
            )}
          </div>

          {/* Discard Pile */}
          <div className="relative">
             <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-slate-400 text-[10px] sm:text-xs font-bold whitespace-nowrap flex flex-col items-center">
               <span>弃牌堆</span>
             </div>
             <AnimatePresence mode="popLayout">
               <motion.div
                 key={topCard.id}
                 initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                 animate={{ scale: 1, opacity: 1, rotate: 0 }}
                 transition={{ type: 'spring', damping: 15 }}
               >
                 <Card card={topCard} disabled />
               </motion.div>
             </AnimatePresence>
             
             {/* Active Suit Indicator for 8s */}
             {state.activeSuit && (
               <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full border-2 border-yellow-500 flex items-center justify-center shadow-lg z-30"
               >
                 <span className={`text-2xl ${SUIT_COLORS[state.activeSuit]}`}>
                   {SUIT_SYMBOLS[state.activeSuit]}
                 </span>
               </motion.div>
             )}
          </div>
        </div>

        {/* Player Hand */}
        <div className="relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#8b0000] text-white px-6 py-1 rounded-full text-sm font-bold shadow-lg z-20 flex items-center gap-2">
            <span>我方手牌</span>
            <span className="bg-white/20 px-2 rounded-md">{state.playerHand.length}</span>
          </div>
          <Hand 
            cards={state.playerHand} 
            isPlayer={true} 
            onCardClick={(card) => state.currentTurn === 'player' && playCard(card, 'player')}
            topCard={topCard}
            activeSuit={state.activeSuit}
            isTurn={state.currentTurn === 'player'}
          />
        </div>
      </div>

      {/* Message Bar */}
      <div className="p-4 bg-[#8b0000] text-white flex items-center justify-center gap-3 z-10">
        <Info size={20} className="text-yellow-400" />
        <p className="text-lg font-medium">{message}</p>
      </div>

      {/* Overlays */}
      {state.status === 'choosing_suit' && (
        <SuitSelector onSelect={handleSuitSelect} />
      )}
      
      {state.status === 'game_over' && state.winner && (
        <GameOver winner={state.winner} onRestart={startGame} />
      )}
    </div>
  );
}
