
import React from 'react';

interface UserBubbleProps {
  text: string;
}

const UserBubble: React.FC<UserBubbleProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-end mb-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-slate-800 text-white p-4 rounded-2xl rounded-tr-none shadow-md max-w-[85%] md:max-w-[70%]">
        <p className="text-sm md:text-base leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

export default UserBubble;
