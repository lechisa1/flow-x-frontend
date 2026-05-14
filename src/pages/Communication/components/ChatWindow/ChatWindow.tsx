import React, { useState, useRef, useMemo } from 'react';
import { Paperclip, Mic, MoveRight, MoveLeft, Search, Edit2, MoreVertical, CheckCheck, X, Calendar } from 'lucide-react'; 
import { Message, Contact, FileItem } from '../../../../types/chattypes';
import { USER_DATA, UserRecord } from '../../../Users/userData';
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

const ChatBubble: React.FC<{ msg: Message; avatar?: string }> = ({ msg, avatar }) => {
  const isMe = msg.isMe;
  const messageDate = new Date(msg.timestamp);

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
      
      {/* Sent Time and Date */}
      <div className={`flex items-center gap-2 mt-2 ${isMe ? 'mr-2' : 'ml-14'}`}>
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
          {messageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        <span className="text-slate-200">•</span>
        <span className="text-[10px] font-black text-slate-400">
          {messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        {isMe && <CheckCheck size={12} className="text-blue-400 ml-1" />}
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
                    <p className="text-xs text-slate-400 truncate w-40 font-medium italic">Sent a message...</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Today</span>
                    <span className="bg-[#143481] text-white text-[10px] font-black px-1.5 py-0.5 rounded-md min-w-[20px] text-center shadow-sm">8</span>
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
             <button onClick={() => onSelect(isGroupActive ? 'u1' : 'g1')} className="flex items-center gap-3 bg-[#143481] text-white border-2 border-[#143481] px-5 py-2.5 rounded-xl hover:bg-[#143481] hover:text-white transition-all shadow-sm active:scale-95 font-text group">
              <div className="flex flex-col -space-y-1 group-hover:rotate-180 transition-transform duration-500">
                <MoveRight size={16} strokeWidth={2.5} />
                <MoveLeft size={16} strokeWidth={2.5} />
              </div>
              <span className="text-[16px] tracking-widest capitalize font-black">Switch View</span>
            </button>
            <MoreVertical className="text-slate-300 cursor-pointer hover:text-slate-500" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar bg-slate-50/50">
          {/* Main Date Header */}
          <div className="flex justify-center mb-10">
            <div className="flex items-center gap-3 bg-white px-6 py-2 rounded-full border border-slate-100 shadow-sm">
              <Calendar size={14} className="text-[#143481]" />
              <span className="text-[11px] text-[#143481] font-black uppercase tracking-[0.2em]">
                {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>

          {mockMessages.map((msg) => (
            <ChatBubble key={msg.id} msg={msg} avatar={activeMember?.avatar} />
          ))}

          {messages.map((msg) => (
            <MessageCard 
              key={msg.id} 
              msg={msg} 
              onReply={() => setReplyingTo(msg)} 
              onReact={onReaction} 
            />
          ))}
        </div>

        {/* Input Area */}
        <footer className="p-8 pt-0 flex flex-col gap-3">
          {replyingTo && (
            <div className="max-w-4xl mx-auto w-full flex items-center justify-between bg-white border-l-4 border-[#143481] p-4 rounded-xl shadow-md animate-in slide-in-from-bottom-4 duration-300">
              <div className="flex flex-col overflow-hidden">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-[#143481] uppercase tracking-widest">Replying to</span>
                  <span className="text-[9px] text-slate-300 font-bold">• {new Date(replyingTo.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-sm text-slate-500 truncate font-medium">"{replyingTo.text}"</p>
              </div>
              <button 
                onClick={() => setReplyingTo(null)}
                className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          )}

          <div className="max-w-4xl mx-auto w-full flex items-center gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="text-slate-400 hover:text-[#143481] transition-all shrink-0">
              <Paperclip size={26} className="rotate-45" />
            </button>
            <div className={`flex-1 flex items-center bg-white border border-slate-200 rounded-2xl px-5 shadow-sm focus-within:ring-4 ring-[#143481]/5 transition-all ${isRecording ? 'border-red-500 bg-red-50/30' : ''}`}>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isRecording ? "Recording Audio Message..." : "Type your message..."}
                disabled={isRecording}
                className="w-full py-5 bg-transparent outline-none text-slate-700 font-bold placeholder:text-slate-300 text-[15px]"
              />
              <button 
                onMouseDown={startRecording} 
                onMouseUp={stopRecording} 
                className={`p-2 transition-all ${isRecording ? 'text-red-500 scale-125 animate-pulse' : 'text-slate-300 hover:text-[#143481]'}`}
              >
                <Mic size={24} />
              </button>
            </div>
            <button onClick={handleSend} className="bg-[#143481] text-white px-10 py-5 rounded-2xl font-black text-[15px] shadow-xl hover:bg-[#0e2a6a] active:scale-95 transition-all shrink-0 uppercase tracking-widest">
              Send
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};