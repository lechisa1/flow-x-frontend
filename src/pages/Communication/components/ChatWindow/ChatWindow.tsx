import React, { useState, useRef, useMemo } from 'react';
import { Paperclip,ArrowLeftRight, MoveRight, MoveLeft, Search, Edit2, X } from 'lucide-react'; 
import { Message, Contact, FileItem } from '../../../../types/chattypes';
import { USER_DATA } from '../../../Users/userData';
import { MessageCard } from '../MessageCard';
import { mockMessages } from '../../../../constants/chatData';

interface ChatWindowProps {
  activeChat?: Contact;
  messages: Message[];
  onSend: (text?: string, file?: FileItem, replyToId?: string, voiceUrl?: string) => void;
  onReaction: (messageId: string, emoji: string) => void;
  onReply: (msg: Message) => void;
  onSelect: (id: string) => void; 
  onOpenMembers?: () => void;
}
export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  activeChat, 
  messages, 
  onSend,
  onReaction,
  onSelect,
  onOpenMembers
}) => {
  const [inputText, setInputText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isGroupActive = activeChat?.type === 'group';

  const allMessages = useMemo(() => [...mockMessages, ...messages], [messages]);

  const activeMember = useMemo(() => 
    USER_DATA.find(u => u.id === selectedMemberId), 
    [selectedMemberId]
  );

  const handleSend = () => {
    if (inputText.trim()) {
      onSend(inputText.trim(), undefined, replyingTo?.id);
      setInputText('');
      setReplyingTo(null);
    }
  };

  return (
    <div className="flex h-full overflow-hidden bg-white font-text">
      {/* COLUMN 2: Member List */}
      {isGroupActive && (
        <aside className="w-72 border-r border-slate-100 flex flex-col bg-white shrink-0">
          <div className="p-5">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-xl font-text text-slate-800 capitalize">Messages</h1>
              <button onClick={onOpenMembers} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100 transition-all">
                <Edit2 size={16} />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input 
                type="text" 
                placeholder="Find member..." 
                className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 text-sm outline-none focus:ring-2 ring-[#143481]/5"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar">
            {USER_DATA.filter(u => u.name.toLowerCase().includes(memberSearch.toLowerCase())).map((member) => (
              <div 
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${selectedMemberId === member.id ? 'bg-[#E7EBF4]' : 'hover:bg-slate-50'}`}
              >
                <img src={member.avatar} className="w-10 h-10 rounded-full object-cover shadow-sm" alt="" />
                <div className="min-w-0">
                  <h4 className="font-text text-slate-800 text-[13px] truncate capitalize">{member.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate italic">Online</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* COLUMN 3: Main Chat Area */}
      <main className="flex-1 flex flex-col bg-[#F9FAFB] relative min-w-0">
        <header className="bg-white p-5 flex justify-between items-center border-b border-slate-100 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
               <img src={activeMember?.avatar || activeChat?.avatar} className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-sm" alt="" />
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h2 className="text-[#143481] text-lg font-text tracking-tight capitalize">{activeMember?.name || activeChat?.name}</h2>
              <span className="text-green-500 text-[10px] font-text capitalize tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
              </span>
            </div>
          </div>
          
          {/* FIGMA ACCURATE SWITCH BUTTON */}
          <button 
            onClick={() => onSelect('toggle')} 
            className="flex items-center gap-3 bg-[#1B388A] text-white pl-4 pr-6 py-3 rounded-2xl transition-all shadow-md active:scale-95"
          >
            <ArrowLeftRight size={22} strokeWidth={2} />
            <span className="text-xl font-text tracking-tight">Switch</span>
          </button>
        </header>

        {/* ... (Rest of component remains consistent) */}

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30">
          {allMessages.map((msg) => (
            <MessageCard 
              key={msg.id} 
              msg={msg} 
              onReply={setReplyingTo} 
              onReact={onReaction} 
            />
          ))}
        </div>

        <footer className="p-6 pt-0 flex flex-col gap-3">
          {replyingTo && (
            <div className="flex items-center justify-between bg-white border-l-4 border-[#143481] p-3 rounded-xl shadow-md animate-in slide-in-from-bottom-2">
              <p className="text-xs text-slate-500 truncate italic">Replying to: "{replyingTo.text}"</p>
              <button onClick={() => setReplyingTo(null)} className="text-slate-300 hover:text-slate-500"><X size={16}/></button>
            </div>
          )}
          <div className="flex items-center gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="text-slate-300 hover:text-[#143481] transition-transform hover:scale-110">
              <Paperclip size={24} className="rotate-45" />
            </button>
            <div className="flex-1 flex items-center bg-white border border-slate-200 rounded-[22px] px-5 shadow-sm focus-within:ring-4 ring-[#143481]/5 transition-all">
              <input 
                className="w-full py-4 bg-transparent outline-none text-[14px] font-text text-slate-700"
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
            </div>
            <button 
              onClick={handleSend} 
              className="bg-[#143481] text-white px-10 py-4 rounded-[22px] capitalize font-text text-xs tracking-widest shadow-xl hover:translate-y-[-2px] active:translate-y-[0px] transition-all"
            >
              send
            </button>
          </div>
        </footer>
      </main>
      <input type="file" ref={fileInputRef} className="hidden" />
    </div>
  );
};