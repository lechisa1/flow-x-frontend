import React from 'react';

interface ChatBubbleProps {
  text: string;
  isUser: boolean;
  senderName?: string;
  avatar?: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ text, isUser, senderName, avatar }) => {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end gap-3 mb-4`}>
      {/* Avatar for Incoming Messages */}
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden shrink-0 border border-gray-50">
          {avatar ? (
            <img src={avatar} alt={senderName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#143481] text-white text-xs font-bold">
              {senderName?.substring(0, 2).toUpperCase() || 'AI'}
            </div>
          )}
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[60%] px-6 py-5 text-xs font-medium leading-relaxed shadow-sm transition-all ${
          isUser
            ? 'bg-[#E9EEF7] text-[#1F2937] rounded-[24px] rounded-br-none'
            : 'bg-[#F1F5F9] text-[#1F2937] rounded-[24px] rounded-tl-none'
        }`}
      >
        {text}
      </div>

      {/* Profile Indicator for User (Outgoing) */}
      {isUser && (
        <div className="w-10 h-10 rounded-full border-2 border-blue-500 shrink-0 flex items-center justify-center bg-white overflow-hidden">
          {avatar ? (
            <img src={avatar} alt="Me" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>
      )}
    </div>
  );
};

export default ChatBubble;