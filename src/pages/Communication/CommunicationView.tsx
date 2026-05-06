import React, { useState, useRef } from 'react';
import { 
  ChevronLeft, Eye, Paperclip, Send, 
  ImageIcon, ChevronDown,
  Plus, ArrowLeftRight, MoreVertical, Edit2, Trash2,
  Reply, Heart, Flame, Laugh, X
} from 'lucide-react';
import { StatCard, ContactItem } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';
// Corrected import based on your error log:
import { mockUsers } from '../Users/userData'; 

// --- Interfaces ---
interface Message {
  id: string;
  text: string;
  isMe: boolean;
  sender?: string;
  time?: string;
  likeCount: number;
  dislikeCount: number;
  userSelection: 'like' | 'dislike' | null;
  replyTo?: { text: string; sender: string; };
  reactions?: {
    heart: number;
    fire: number;
    laugh: number;
    thumbsup: number;
    surprised: number;
    sad: number;
  };
  myActiveReaction?: 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad' | null;
}

interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group';
  role?: string;
  memberCount?: number;
  email?: string;
  members?: string[]; 
}

interface FileItem {
  name: string;
  type: string;
  size?: string;
  url?: string;
}

const CommunicationView: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [emailSearch, setEmailSearch] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null); 
  
  const [allContacts, setAllContacts] = useState<Contact[]>([
    ...(mockContacts as Contact[]),
    ...(mockUsers as any[]).map(u => ({
        id: u.id,
        name: u.name,
        type: 'individual' as const,
        role: u.role || 'Member',
        email: u.email
    }))
  ]);

  const [activeContactId, setActiveContactId] = useState(allContacts[0]?.id || 'g1');
  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [groupToEdit, setGroupToEdit] = useState<Contact | null>(null);
  const [conversations, setConversations] = useState<Record<string, Message[]>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeContact = allContacts.find(c => c.id === activeContactId);

  const handleSwitchContact = () => {
    if (!activeContact) return;
    if (activeContact.type === 'group') {
      const memberIds = activeContact.members || [];
      const groupMembers = allContacts.filter(c => 
        memberIds.includes(c.id) && c.type === 'individual'
      );
      if (groupMembers.length > 0) {
        setActiveContactId(groupMembers[0].id);
      } else {
        const currentIndex = allContacts.findIndex(c => c.id === activeContactId);
        const nextIndex = (currentIndex + 1) % allContacts.length;
        setActiveContactId(allContacts[nextIndex].id);
      }
    } else {
      const currentIndex = allContacts.findIndex(c => c.id === activeContactId);
      const nextIndex = (currentIndex + 1) % allContacts.length;
      setActiveContactId(allContacts[nextIndex].id);
    }
  };

  const handleEmailSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = allContacts.find(c => c.email?.toLowerCase() === emailSearch.toLowerCase());
    if (found) {
      setActiveContactId(found.id);
      setEmailSearch('');
    } else {
      alert("No user found with that email.");
    }
  };

  const handleViewFile = (file: FileItem) => {
    if (file.url) window.open(file.url, '_blank');
  };

  const handleDeleteGroup = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this group?")) {
      setAllContacts(prev => prev.filter(c => c.id !== id));
      if (activeContactId === id) setActiveContactId(allContacts[0]?.id);
    }
    setOpenMenuId(null);
  };

  const handleEditGroup = (contact: Contact, e: React.MouseEvent) => {
    e.stopPropagation();
    setGroupToEdit(contact);
    setIsModalOpen(true);
    setOpenMenuId(null);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageInput,
      isMe: true,
      sender: "Samson K.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likeCount: 0,
      dislikeCount: 0,
      userSelection: null,
      reactions: { heart: 0, fire: 0, laugh: 0, thumbsup: 0, surprised: 0, sad: 0 },
      myActiveReaction: null,
      replyTo: replyingTo ? { text: replyingTo.text, sender: replyingTo.sender || "User" } : undefined
    };
    setConversations(prev => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] || []), newMessage]
    }));
    setMessageInput('');
    setReplyingTo(null);
  };

  const handleReaction = (msgId: string, type: 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad') => {
    setConversations(prev => ({
      ...prev,
      [activeContactId]: (prev[activeContactId] || []).map(m => {
        if (m.id === msgId) {
          const currentReaction = m.myActiveReaction;
          const newReactions = { ...m.reactions! } as any;

          if (currentReaction === type) {
            newReactions[type] = Math.max(0, (newReactions[type] || 0) - 1);
            return { ...m, reactions: newReactions, myActiveReaction: null };
          }

          if (currentReaction) {
            newReactions[currentReaction] = Math.max(0, (newReactions[currentReaction] || 0) - 1);
          }

          newReactions[type] = (newReactions[type] || 0) + 1;
          
          return { 
            ...m, 
            reactions: newReactions,
            myActiveReaction: type
          };
        }
        return m;
      })
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles = Array.from(files).map(f => ({
      name: f.name,
      type: f.name.split('.').pop() || 'file',
      size: `${(f.size / 1024).toFixed(1)} KB`,
      url: URL.createObjectURL(f)
    }));
    setUploadedFiles(prev => [...newFiles, ...prev]);
  };

  const getFileStyle = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return { bg: 'bg-[#FDF2F2]', text: 'text-[#FF4D4D]', iconBg: 'bg-[#F9EAEA]', badge: 'bg-[#FF4D4D]', label: '.PDF' };
    if (t.includes('docx') || t.includes('doc')) return { bg: 'bg-[#F0F4F8]', text: 'text-[#1A3673]', iconBg: 'bg-[#E2E8F0]', badge: 'bg-[#1A3673]', label: '.DOCX' };
    if (t.includes('jpg') || t.includes('png') || t.includes('jpeg')) return { bg: 'bg-[#FEF6E7]', text: 'text-[#F6AD55]', iconBg: 'bg-[#F9EBD3]', badge: 'bg-[#F6AD55]', label: '.JPG' };
    return { bg: 'bg-gray-50', text: 'text-gray-500', iconBg: 'bg-gray-200', badge: 'bg-gray-500', label: '.FILE' };
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#F9FAFB] overflow-hidden font-sans">
      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />

      <CreateGroupModal 
        isOpen={isModalOpen} 
        initialData={groupToEdit} 
        onClose={() => { setIsModalOpen(false); setGroupToEdit(null); }} 
        onConfirm={(group) => {
          if (groupToEdit) {
            setAllContacts(prev => prev.map(c => 
              c.id === groupToEdit.id 
                ? { ...c, name: group.name, members: group.members, memberCount: group.members.length } 
                : c
            ));
          } else {
            setAllContacts([{ 
                id: `g${Date.now()}`, 
                name: group.name, 
                type: 'group', 
                members: group.members, 
                memberCount: group.members.length 
            }, ...allContacts]);
          }
          setIsModalOpen(false);
          setGroupToEdit(null);
        }} 
      />

      <header className="px-12 py-5 shrink-0 bg-transparent">
        <div className="grid grid-cols-4 gap-6 items-center">
          <div className="col-span-2 flex items-center gap-10">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-[#1A3673] font-bold text-xs shadow-sm hover:bg-gray-50 transition-colors shrink-0">
              <ChevronLeft size={16} strokeWidth={3} /> Back
            </button>
            <div className="relative flex-1 max-w-xl">
              <input type="text" placeholder="Search Team" className="w-full h-11 bg-white border border-gray-100 rounded-xl px-5 text-sm text-gray-400 outline-none shadow-sm" />
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
            </div>
          </div>
          <div className="col-start-3 col-span-1">
            <form onSubmit={handleEmailSearch} className="flex items-center gap-2 w-full">
              <div className="relative flex-1">
                <span className="absolute -top-2 left-3 px-1 bg-[#F9FAFB] text-[9px] font-bold text-gray-400 z-10">User Email</span>
                <input type="email" value={emailSearch} onChange={(e) => setEmailSearch(e.target.value)} placeholder="Email..." className="w-full h-10 bg-white border border-gray-100 rounded-lg px-3 text-xs outline-none shadow-sm focus:border-blue-200" />
              </div>
              <button type="submit" className="h-10 px-4 bg-[#1A3673] text-white rounded-lg font-bold text-[11px] shadow-md hover:bg-[#152b5c] transition-all">Search</button>
            </form>
          </div>
        </div>
      </header>

      <main className="px-12 pb-8 flex-1 overflow-hidden grid grid-cols-12 gap-8 mt-4">
        <div className="col-span-9 flex flex-col gap-8 overflow-hidden">
          <div className="grid grid-cols-4 gap-6 shrink-0">
            <StatCard label="Pending Reply" value="3" trend="↑ 2%" icon="clock" />
            <StatCard label="Team Members" value={allContacts.filter(c => c.type === 'individual').length.toString()} trend="↑ 25%" icon="users" />
            <StatCard label="Open Positions" value="12" trend="↑ 12%" icon="user-plus" />
            <StatCard label="Avg. Response Time" value="2.5h" trend="↓ 8.9%" icon="zap" />
          </div>

          <div className="flex-1 grid grid-cols-9 gap-8 overflow-hidden min-h-0">
            <aside className="col-span-3 overflow-y-auto pr-2 custom-scrollbar bg-white rounded-[35px] p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <span className="text-2xl font-bold text-[#C9D1D9] uppercase tracking-tighter">Group</span>
                <button onClick={() => { setGroupToEdit(null); setIsModalOpen(true); }} className="flex items-center gap-2 bg-[#1A3673] text-white px-3 py-1.5 rounded-lg hover:bg-[#152b5c] transition-all shadow-sm">
                  <div className="bg-white/20 rounded-full p-0.5"><Plus size={14} strokeWidth={4} /></div>
                  <span className="text-[11px] font-bold tracking-tight">Create </span>
                </button>
              </div>

              <div className="space-y-2">
                {allContacts.map(c => (
                  <div key={c.id} className="relative group/contact">
                    <div onClick={() => setActiveContactId(c.id)} className="cursor-pointer">
                      <ContactItem name={c.name} isGroup={c.type === 'group'} isSelected={c.id === activeContactId} avatar={getAvatar(c.name, c.type === 'group')} memberCount={c.memberCount} role={c.role} />
                    </div>
                    {c.type === 'group' && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
                        <button onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === c.id ? null : c.id); }} className="p-1 text-gray-400 hover:text-[#1A3673] transition-colors">
                          <MoreVertical size={18} />
                        </button>
                        {openMenuId === c.id && (
                          <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-30">
                            <button onClick={(e) => handleEditGroup(c, e)} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-[#1A3673]">
                              <Edit2 size={14} /> Edit
                            </button>
                            <button onClick={(e) => handleDeleteGroup(c.id, e)} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50">
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </aside>

            <section className="col-span-6 bg-white rounded-[45px] border border-gray-100 shadow-xl flex flex-col overflow-hidden">
              <div className="px-10 py-6 flex justify-between items-center border-b shrink-0">
                <div className="flex gap-4 items-center">
                  <img src={getAvatar(activeContact?.name || '', activeContact?.type === 'group')} className="w-12 h-12 rounded-full object-cover" alt="avatar" />
                  <div>
                    <h2 className="text-xl font-bold text-[#1A3673]">{activeContact?.name}</h2>
                    <p className="text-[11px] text-gray-400 font-medium">{activeContact?.email || 'Active Now'}</p>
                  </div>
                </div>
                <button onClick={handleSwitchContact} className="flex items-center gap-3 bg-[#1A3673] text-white px-6 py-4 rounded-xl shadow-md hover:bg-[#152b5c] transition-all">
                  <ArrowLeftRight size={22} strokeWidth={2.5} />
                  <span className="text-xl font-medium tracking-tight text-[11px]">Switch</span>
                </button>
              </div>

              <div className="flex-1 p-10 overflow-y-auto custom-scrollbar bg-[#FAFAFA] space-y-6">
                {(conversations[activeContactId] || []).map((msg) => (
                  <div key={msg.id} className={`flex gap-3 group relative ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                    {!msg.isMe && (
                       <img src={getAvatar(activeContact?.name || '')} className="w-10 h-10 rounded-full object-cover shrink-0" alt="" />
                    )}
                    <div className="flex flex-col max-w-[85%]">
                      {msg.replyTo && (
                        <div className="bg-gray-200/50 p-2 mb-[-10px] rounded-t-xl text-[11px] border-l-4 border-[#1A3673] italic text-gray-500 truncate">
                          Replying to: {msg.replyTo.text}
                        </div>
                      )}
                      <div className={`p-5 text-[13.5px] leading-relaxed shadow-sm relative
                        ${msg.isMe 
                          ? 'bg-[#DDE2E8] text-[#334155] rounded-2xl rounded-tr-none' 
                          : 'bg-white text-[#334155] border border-gray-100 rounded-2xl rounded-tl-none'}`}
                      >
                        <p>{msg.text}</p>
                        
                        {/* Thin Vertical Reaction Line on Hover */}
                        <div className={`absolute top-0 ${msg.isMe ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-2 bg-white shadow-xl border border-gray-100 rounded-full py-3 px-1.5 z-10 max-h-40 overflow-y-auto custom-scrollbar-mini`}>
                          <button onClick={() => setReplyingTo(msg)} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 mb-1 border-b border-gray-50"><Reply size={14}/></button>
                          <button onClick={() => handleReaction(msg.id, 'heart')} className="text-sm hover:scale-125 transition-transform">❤️</button>
                          <button onClick={() => handleReaction(msg.id, 'fire')} className="text-sm hover:scale-125 transition-transform">🔥</button>
                          <button onClick={() => handleReaction(msg.id, 'laugh')} className="text-sm hover:scale-125 transition-transform">😂</button>
                          <button onClick={() => handleReaction(msg.id, 'thumbsup')} className="text-sm hover:scale-125 transition-transform">👍</button>
                          <button onClick={() => handleReaction(msg.id, 'surprised')} className="text-sm hover:scale-125 transition-transform">😮</button>
                          <button onClick={() => handleReaction(msg.id, 'sad')} className="text-sm hover:scale-125 transition-transform">😢</button>
                        </div>
                      </div>

                      {/* Display Active Reactions */}
                      {(Object.values(msg.reactions || {}).some(count => count > 0)) && (
                        <div className={`flex flex-wrap gap-1 mt-1 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                          {msg.reactions?.heart! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">❤️ {msg.reactions?.heart}</span>}
                          {msg.reactions?.fire! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">🔥 {msg.reactions?.fire}</span>}
                          {msg.reactions?.laugh! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">😂 {msg.reactions?.laugh}</span>}
                          {msg.reactions?.thumbsup! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">👍 {msg.reactions?.thumbsup}</span>}
                          {msg.reactions?.surprised! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">😮 {msg.reactions?.surprised}</span>}
                          {msg.reactions?.sad! > 0 && <span className="bg-white px-2 py-0.5 rounded-full shadow-sm text-[10px] border border-gray-50">😢 {msg.reactions?.sad}</span>}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 border-t bg-white shrink-0">
                {replyingTo && (
                  <div className="mb-3 p-3 bg-gray-50 border-l-4 border-[#1A3673] rounded-lg flex justify-between items-center">
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-bold text-[#1A3673]">Replying to {replyingTo.sender}</p>
                      <p className="text-xs text-gray-500 truncate">{replyingTo.text}</p>
                    </div>
                    <button onClick={() => setReplyingTo(null)} className="text-gray-400 hover:text-red-500"><X size={16}/></button>
                  </div>
                )}
                <div className="flex gap-4 items-center bg-gray-50 p-2 rounded-3xl border border-gray-100">
                  <button onClick={() => fileInputRef.current?.click()} className="p-3 text-gray-400 hover:text-[#1A3673] transition-colors"><Paperclip size={24} /></button>
                  <input value={messageInput} onChange={e => setMessageInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMessage()} className="flex-1 bg-transparent px-4 outline-none text-sm" placeholder="Type here..." />
                  <button onClick={handleSendMessage} className="bg-[#1A3673] text-white p-4 rounded-2xl hover:opacity-90"><Send size={20} /></button>
                </div>
              </div>
            </section>
          </div>
        </div>

        <aside className="col-span-3 bg-white rounded-[45px] border border-gray-100 p-8 shadow-xl flex flex-col overflow-hidden h-full">
          <h3 className="text-xl font-bold text-[#1A3673] mb-8 shrink-0">Uploaded files ({uploadedFiles.length} Files)</h3>
          <div className="space-y-6 overflow-y-auto custom-scrollbar flex-1 pr-1">
            {uploadedFiles.map((file, i) => {
              const style = getFileStyle(file.type);
              return (
                <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-50 rounded-[28px] hover:shadow-lg transition-all group">
                  <div className="flex items-center gap-5">
                    <div className={`relative w-[60px] h-[75px] ${style.iconBg} rounded-xl flex flex-col items-center justify-center`}>
                      <div className="absolute top-0 right-0 w-5 h-5 bg-white/40 rounded-bl-xl border-b border-l border-white/20" />
                      {file.type.match(/jpg|png|jpeg/i) ? <ImageIcon className={style.text} size={28}/> : <div className="space-y-1.5 w-8"><div className={`h-1 rounded-full ${style.badge} opacity-20`} /><div className={`h-1 rounded-full ${style.badge} opacity-20`} /><div className={`h-1 rounded-full ${style.badge} opacity-20`} /></div>}
                      <div className={`absolute -bottom-1 -right-2 ${style.badge} text-white text-[10px] font-black px-3 py-1 rounded-lg shadow-sm border-2 border-white`}>{style.label}</div>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[15px] font-bold text-[#1A3673] truncate w-28">{file.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{file.type} File</p>
                    </div>
                  </div>
                  <button onClick={() => handleViewFile(file)} className="text-[#1A3673] p-2 hover:bg-blue-50 rounded-full transition-colors"><Eye size={24} /></button>
                </div>
              );
            })}
          </div>
        </aside>
      </main>

      <style>{`
        .custom-scrollbar-mini::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar-mini::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-mini::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default CommunicationView;