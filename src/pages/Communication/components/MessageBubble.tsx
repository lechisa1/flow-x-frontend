import React from 'react';
import { USER_DATA } from '../../Users/userData'; // Ensure path matches your project structure

interface MessageBubbleProps {
  text: string;
  isMe: boolean;
  avatar?: string;
  reactions?: { emoji: string; count: number }[];
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ text, isMe, avatar, reactions }) => {
  // 1. Fetch source of truth from USER_DATA
  const me = USER_DATA.find(u => u.id === 'u2'); // Dr. Hana
  const defaultOpponent = USER_DATA.find(u => u.id === 'u1'); // Solomon Abebe

  // 2. Avatar logic: Use prop avatar, otherwise fallback to USER_DATA defaults
  const displayAvatar = avatar || (isMe ? me?.avatar : defaultOpponent?.avatar);

  return (
    <div className={`flex items-start gap-4 mb-8 ${isMe ? 'flex-row-reverse' : 'flex-row'} font-jost`}>
      {/* Avatar Container */}
      <div className="shrink-0">
        <img 
          src={displayAvatar} 
          className={`w-12 h-12 rounded-full shadow-md object-cover ${
            isMe ? 'border-2 border-[#1B388A]/10' : 'border-2 border-white'
          }`} 
          alt={isMe ? "My avatar" : "Contact avatar"} 
        />
      </div>

      {/* Message Container */}
      <div className="relative max-w-[65%] group">
        <div className={`px-6 py-4 rounded-[22px] text-[15px] leading-relaxed shadow-[0px_2px_8px_rgba(0,0,0,0.04)] transition-all ${
          isMe 
            ? 'bg-[#DEE2E9] text-[#1B388A] rounded-tr-none font-medium' // Primary sender style
            : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none' // Recipient style
        }`}>
          {text}
        </div>

        {/* Reaction Pill */}
        {reactions && reactions.length > 0 && (
          <div className={`absolute -bottom-3 ${isMe ? '-left-2' : '-right-2'}`}>
            <div className="bg-white text-[14px] p-1 px-1.5 rounded-full shadow-md border border-slate-50 flex items-center justify-center cursor-default hover:scale-110 transition-transform">
              {reactions[0].emoji}
              {reactions[0].count > 1 && (
                <span className="ml-1 text-[10px] font-text text-slate-400">{reactions[0].count}</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};