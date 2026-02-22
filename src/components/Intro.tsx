
import React from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen } from 'lucide-react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 bg-[#f5f2ed] flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="max-w-3xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 sm:p-12 rounded-3xl border-4 border-yellow-600 shadow-2xl relative"
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#8b0000] text-white px-8 py-2 rounded-full font-calligraphy text-2xl border-2 border-yellow-500">
            幸运 8 点
          </div>

          <div className="mt-8 mb-10 text-center">
            <h1 className="text-6xl sm:text-8xl font-calligraphy text-[#8b0000] mb-4">三国风云</h1>
            <p className="text-slate-500 italic">—— 经典 疯狂 8 点 纸牌游戏 ——</p>
          </div>

          <div className="space-y-6 mb-12">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-100 p-2 rounded-lg text-yellow-700 shrink-0">
                <BookOpen size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">游戏规则</h3>
                <ul className="text-slate-600 space-y-2 list-disc list-inside">
                  <li>每人初始分发 <span className="text-[#8b0000] font-bold">8 张</span> 牌。</li>
                  <li>出牌需匹配弃牌堆顶牌的 <span className="font-bold">花色</span> 或 <span className="font-bold">点数</span>。</li>
                  <li><span className="text-[#8b0000] font-bold">数字 8</span> 是万能牌，可随时打出并指定新花色。</li>
                  <li>无牌可出时需从摸牌堆 <span className="font-bold">摸一张牌</span>。</li>
                  <li>最先清空手牌者获胜。</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full py-6 bg-[#8b0000] text-white rounded-2xl text-3xl font-bold hover:bg-[#a52a2a] transition-all flex items-center justify-center gap-4 shadow-xl active:scale-95 group"
          >
            <Play size={32} className="group-hover:translate-x-1 transition-transform" />
            开始游戏
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Intro;
