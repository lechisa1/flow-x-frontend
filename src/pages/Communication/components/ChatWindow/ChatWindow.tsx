import React, { useState, useRef, useMemo } from 'react';
import { Paperclip, Mic, MoveRight, MoveLeft, Search, Edit2, MoreVertical, CheckCheck } from 'lucide-react'; 
import { Message, Contact, FileItem } from '../../../../types/chattypes';
import { USER_DATA, UserRecord } from '../../../Users/userData';
import { MessageCard } from '../MessageCard';
import { mockMessages } from '../../../../constants/chatData';

interface ChatWindowProps {
  activeChat?: Contact;
  messages: Message[]; // These are the live messages from your state
  onSend: (text?: string, file?: FileItem, replyToId?: string, voiceUrl?: string) => void;
  onReaction: (messageId: string, emoji: string) => void;
  onReply: (msg: Message) => void;
  onSelect: (id: string) => void; 
  onOpenMembers?: () => void;
}

/**
 * Helper component for Figma-style message bubbles
 */
const ChatBubble: React.FC<{ msg: Message; avatar?: string }> = ({ msg, avatar }) => {
  const isMe = msg.isMe;
  return (
    <div className={`flex flex-col ${isMe ? 'items-end w-full' : 'items-start max-w-[80%]'}`}>
      <div className={`flex items-end gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
        {!isMe && (
          <img 
            src={avatar || msg.avatar || '/api/placeholder/40/40'} 
            className="w-10 h-10 rounded-full object-cover shadow-sm border border-slate-100" 
            alt="" 
          />
        )}
        <div className={`p-4 shadow-sm ${
          isMe 
            ? 'bg-[#143481] text-white rounded-[20px] rounded-br-none shadow-md' 
            : 'bg-white border border-slate-100 text-slate-700 rounded-[20px] rounded-bl-none'
        }`}>
          <p className="text-[15px] leading-relaxed font-text">{msg.text}</p>
        </div>
      </div>
      <div className={`flex items-center gap-1 mt-2 ${isMe ? 'mr-2' : 'ml-14'}`}>
        <span className="text-[10px] font-text text-slate-300 capitalize tracking-wider">
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        {isMe && <CheckCheck size={12} className="text-blue-400" />}
      </div>
    </div>
  );
};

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
  const [isRecording, setIsRecording] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isGroupActive = activeChat?.type === 'group';

  const displayUser = useMemo(() => {
    return (activeChat || USER_DATA[0]) as UserRecord & Contact;
  }, [activeChat]);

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

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;
      const chunks: Blob[] = [];
      
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        const audioURL = window.URL.createObjectURL(audioBlob);
        onSend(undefined, undefined, replyingTo?.id, audioURL);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      alert("Could not access microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex h-full overflow-hidden font-text bg-white">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
                onSend(undefined, { id: Date.now().toString(), name: file.name, size: '0', type: file.type, url: URL.createObjectURL(file) });
            }
        }} 
      />
      
      {/* COLUMN 2: Member List */}
      {isGroupActive && (
        <aside className="w-[400px] border-r border-slate-100 flex flex-col bg-white">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold text-slate-800">Messages</h1>
                <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-sm font-text">29</span>
              </div>
              <button onClick={onOpenMembers} className="p-2 bg-slate-50 rounded-full text-slate-400 border border-slate-100 hover:bg-slate-100 transition-colors">
                <Edit2 size={18} />
              </button>
            </div>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#143481]" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 outline-none focus:ring-2 ring-[#143481]/5 focus:bg-white transition-all"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
            {USER_DATA.filter(u => u.name.toLowerCase().includes(memberSearch.toLowerCase())).map((member) => (
              <div 
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${selectedMemberId === member.id ? 'bg-[#E7EBF4]' : 'hover:bg-slate-50'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={member.avatar} className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-white" alt="" />
                    {member.status === 'Active' && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-slate-800 text-[14px] truncate">{member.name}</h4>
                    <p className="text-xs text-slate-400 truncate w-40 font-medium">Enter your message description here...</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[10px] text-slate-300 font-text capitalize">12:25 PM</span>
                    <span className="bg-[#143481] text-white text-[10px] font-text px-1.5 py-0.5 rounded-full min-w-[20px] text-center">8</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* COLUMN 3: Communication Thread */}
      <main className="flex-1 flex flex-col bg-[#F9FAFB]">
        <header className="bg-white p-6 flex justify-between items-center border-b border-slate-100 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <img src={activeMember?.avatar || displayUser.avatar} className="w-14 h-14 rounded-full object-cover border border-slate-100 shadow-sm" alt="" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[#143481] text-xl font-semibold tracking-tight">{activeMember?.name || displayUser.name}</h2>
                <span className="bg-green-50 text-green-500 text-[10px] px-2 py-0.5 rounded-full font-text capitalize tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                </span>
              </div>
              <p className="text-slate-400 text-sm font-medium">@{activeMember?.name.toLowerCase().replace(/\s/g, '_') || 'group_chat'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-[#143481] text-white px-6 py-2.5 rounded-xl text-sm font-text shadow-md hover:bg-[#0e2a6a] transition-all active:scale-95">
              View Profile
            </button>
            <button onClick={() => onSelect(isGroupActive ? 'u1' : 'g1')} className="flex items-center gap-3 bg-[#143481] text-white border-2 border-[#143481] px-5 py-2.5 rounded-xl hover:bg-[#143481] hover:text-white transition-all shadow-sm active:scale-95 font-text">
              <div className="flex flex-col -space-y-1">
                <MoveRight size={16} strokeWidth={2.5} />
                <MoveLeft size={16} strokeWidth={2.5} />
              </div>
              <span className="text-[18px] tracking-widest capitalize font-text">Switch</span>
            </button>
            <MoreVertical className="text-slate-300 cursor-pointer hover:text-slate-500" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar bg-slate-50/50">
          <div className="flex justify-center mb-10">
            <span className="bg-white px-5 py-1.5 rounded-full text-[11px] text-slate-400 border border-slate-100 shadow-sm font-text capitalize tracking-[0.2em]">
              {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          {/* 1. Render Figma Mock Messages from constants */}
          {mockMessages.map((msg) => (
            <ChatBubble key={msg.id} msg={msg} avatar={activeMember?.avatar} />
          ))}

          {/* 2. Render Live Dynamic Messages (Sent by user) */}
          {messages.map((msg) => (
            <MessageCard key={msg.id} msg={msg} onReply={setReplyingTo} onReact={onReaction} />
          ))}
        </div>

        {/* Input Area */}
        <footer className="p-8 pt-0">
          <div className="max-w-4xl mx-auto flex items-center gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="text-slate-400 hover:text-[#143481] transition-all shrink-0">
              <Paperclip size={26} className="rotate-45" />
            </button>
            <div className={`flex-1 flex items-center bg-white border border-slate-200 rounded-xl px-4 shadow-sm focus-within:ring-2 ring-[#143481]/5 transition-all ${isRecording ? 'border-red-500 bg-red-50/30' : ''}`}>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isRecording ? "Recording audio..." : "Type your message..."}
                disabled={isRecording}
                className="w-full py-4 bg-transparent outline-none text-slate-700 font-text placeholder:text-slate-300"
              />
              <button 
                onMouseDown={startRecording} 
                onMouseUp={stopRecording} 
                className={`p-2 transition-all ${isRecording ? 'text-red-500 scale-110 animate-pulse' : 'text-slate-300 hover:text-[#143481]'}`}
              >
                <Mic size={22} />
              </button>
            </div>
            <button onClick={handleSend} className="bg-[#143481] text-white px-10 py-4 rounded-xl font-text shadow-lg hover:bg-[#0e2a6a] active:scale-95 transition-all shrink-0">
              Send
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};