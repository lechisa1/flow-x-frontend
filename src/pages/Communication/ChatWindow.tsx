import React from 'react';
import { Paperclip, X, ShieldCheck } from 'lucide-react';
import { Message, Contact, ReactionType } from './types';
import { getAvatar } from './avatarHelper';

interface ChatWindowProps {
  activeContact?: Contact;
  messages: Message[];
  messageInput: string;
  setMessageInput: (val: string) => void;
  onSend: () => void;
  replyingTo: Message | null;
  setReplyingTo: (msg: Message | null) => void;
  onReact: (id: string, type: ReactionType) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  activeContact, messages, messageInput, setMessageInput, onSend, replyingTo, setReplyingTo 
}) => {
  return (
    <section className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col min-h-0 overflow-hidden">
      <div className="px-6 py-4 flex justify-between items-center border-b border-gray-50 shrink-0">
        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
            <img src={getAvatar(activeContact?.name || '')} className="w-full h-full object-cover" alt="" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#143481]">{activeContact?.name}</h2>
            <p className="text-[10px] text-gray-400 font-medium">{activeContact?.email || 'No email provided'}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase">
          <ShieldCheck size={12}/> Admin Sync Active
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white custom-scrollbar">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-xs italic">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
              <div className={`text-[11px] font-medium px-4 py-3 shadow-sm ${msg.isMe ? 'bg-[#E9EEF7] rounded-[18px] rounded-br-none' : 'bg-[#F1F5F9] rounded-[18px] rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-6 border-t border-gray-50">
        {replyingTo && (
          <div className="flex items-center justify-between bg-gray-50 px-4 py-1.5 border-t border-x rounded-t-xl">
            <span className="text-[10px] font-semibold text-[#143481] italic">Replying...</span>
            <X size={12} className="cursor-pointer text-gray-400" onClick={() => setReplyingTo(null)} />
          </div>
        )}
        <div className="flex items-center gap-3">
          <Paperclip size={20} className="text-slate-400 rotate-45 cursor-pointer hover:text-[#143481]" />
          <input 
            value={messageInput} 
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSend()}
            className="flex-1 h-10 border border-slate-200 rounded-[12px] px-4 text-xs outline-none font-medium focus:border-[#143481] transition-colors"
            placeholder="Type here..." 
          />
          <button onClick={onSend} className="h-9 px-6 bg-[#143481] text-white rounded-[8px] text-xs font-semibold shadow-md active:scale-95 transition-transform">Send</button>
        </div>
      </div>
    </section>
  );
};