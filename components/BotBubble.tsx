
import React from 'react';

interface BotBubbleProps {
  text: string;
  isTyping?: boolean;
}

const BotBubble: React.FC<BotBubbleProps> = ({ text, isTyping = false }) => {
  return (
    <div className="flex flex-col items-start mb-6 animate-in fade-in slide-in-from-left-4 duration-300">
      <div className="flex items-center gap-2 mb-1 ml-1">
        <div className="w-6 h-6 bg-[#E12026] rounded-sm flex items-center justify-center shadow-sm transform rotate-3">
          <span className="text-white font-black text-[10px]">G</span>
        </div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Assistente Moto G</span>
      </div>
      <div className="bg-white text-slate-800 p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-200 max-w-[85%] md:max-w-[70%]">
        {isTyping ? (
          <div className="flex gap-1 py-1">
            <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce"></div>
          </div>
        ) : (
          <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{text}</p>
        )}
      </div>
    </div>
  );
};

export default BotBubble;
