import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  CheckCircle2,
  ChevronLeft,
  Mail,
  Plus,
  Eye,
  Send,
  MoreVertical,
  Edit3,
  UserMinus,
  Smile,
  Reply
} from 'lucide-react';
import { ContactItem, StatCard } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';
import { mockUsers } from '../Users/userData';

// =====================================================
// INTERFACES & TYPES
// =====================================================
type AccessStatus = 'none' | 'pending' | 'granted';

interface Reaction {
  emoji: string;
  count: number;
}

interface Message {
  id: string;
  text: string;
  isMe: boolean;
  sender?: string;
  timestamp: string;
  reactions: Reaction[];
  file?: FileItem;
}

interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group';
  role?: string;
  memberCount?: number;
  email?: string;
  unreadCount?: number; 
}

interface FileItem {
  id?: string;
  name: string;
  type: string;
  size?: string;
  url?: string;
}

const GROUP_AVATAR_URL = '/icons/group_avatar.svg'; 

const getFileStyle = (type: string) => {
  const t = type.toLowerCase();
  if (t.includes('pdf')) return { iconPath: '/icons/pdficon.svg' };
  if (t.includes('csv')) return { iconPath: '/icons/csv_icon.svg' };
  if (t.includes('jpg') || t.includes('png') || t.includes('image')) {
    return { iconPath: '/icons/image_icon.svg.svg' };
  }
  if (t.includes('doc') || t.includes('word')) return { iconPath: '/icons/wordicon1.svg' };
  return { iconPath: '/icons/folder_icon.svg' };
};

const CommunicationView: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [accessStatus, setAccessStatus] = useState<AccessStatus>('none');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State to handle the persistent visibility of the edit menu
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const [allContacts, setAllContacts] = useState<Contact[]>(() => {
    const groups = (mockContacts as Contact[]).map(c => ({...c, unreadCount: c.id === 'g1' ? 2 : 0}));
    const individuals = (mockUsers as any[]).map((u) => ({
      id: String(u.id),
      name: u.name,
      type: 'individual' as const,
      role: u.role || 'Expert',
      email: u.email,
      unreadCount: 0
    }));
    return [...groups, ...individuals];
  });

  const [activeContactId, setActiveContactId] = useState('u1');
  const [activeGroupId, setActiveGroupId] = useState('g1');
  const [viewMode, setViewMode] = useState<'individual' | 'group'>('group');

  const activeChatId = viewMode === 'group' ? activeGroupId : activeContactId;
  const activeContact = useMemo(() => allContacts.find((c) => c.id === activeChatId), [allContacts, activeChatId]);

  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  
  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    g1: [{ 
      id: 'm1', 
      text: "Good morning! I've completed the core architecture.", 
      isMe: false, 
      sender: 'Expert',
      timestamp: '10:30 AM',
      reactions: [{ emoji: '👍', count: 1 }]
    }]
  });

  const handleContactClick = (id: string, mode: 'individual' | 'group') => {
    if (mode === 'group') setActiveGroupId(id);
    else setActiveContactId(id);
    setViewMode(mode);
    setAllContacts(prev => prev.map(c => c.id === id ? { ...c, unreadCount: 0 } : c));
    setActiveMenuId(null); // Close any open menus when switching chats
  };

  const handleSendMessage = (attachedFile?: FileItem) => {
    if (!messageInput.trim() && !attachedFile) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageInput,
      isMe: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      file: attachedFile
    };
    setConversations(prev => ({ ...prev, [activeChatId]: [...(prev[activeChatId] || []), newMessage] }));
    setMessageInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newFile: FileItem = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type.split('/')[1].toUpperCase(),
        url: URL.createObjectURL(file),
        size: (file.size / 1024).toFixed(1) + ' KB'
      };
      setUploadedFiles(prev => [newFile, ...prev]);
      handleSendMessage(newFile);
    }
  };

  const addReaction = (msgId: string, emoji: string) => {
    setConversations(prev => {
      const chat = [...(prev[activeChatId] || [])];
      const msgIdx = chat.findIndex(m => m.id === msgId);
      if (msgIdx === -1) return prev;

      const updatedMsg = { ...chat[msgIdx] };
      const reactions = [...updatedMsg.reactions];
      const reactIdx = reactions.findIndex(r => r.emoji === emoji);

      if (reactIdx > -1) {
        reactions[reactIdx] = { ...reactions[reactIdx], count: reactions[reactIdx].count + 1 };
      } else {
        reactions.push({ emoji, count: 1 });
      }

      updatedMsg.reactions = reactions;
      chat[msgIdx] = updatedMsg;
      return { ...prev, [activeChatId]: chat };
    });
  };

  const handleRequestAccess = () => setAccessStatus('pending');

  const toggleMenu = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  if (!isAdmin && accessStatus !== 'granted') {
    return (
      <div className="h-screen w-full bg-[#F8FAFC] flex flex-col p-12 relative">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E9EEF7] flex items-center justify-center">
            <img src="/icons/Vector.svg" className="w-5 h-5" alt="Message Icon" />
          </div>
          <div>
            <h1 className="text-[#143481] text-lg font-semibold leading-tight">Messaging</h1>
            <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Direct Chat • Group Chat Access</p>
          </div>
        </div>
        <button onClick={() => setIsAdmin(true)} className="absolute top-8 right-8 px-4 py-2 rounded-full border border-gray-200 bg-white text-[10px] hover:bg-gray-50 transition-colors">Dev: Admin Mode</button>
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="flex items-center gap-3 mb-12 text-[#F59E0B] text-2xl font-semibold">
            <AlertCircle size={32} fill="currentColor" className="text-white" />
            <span>You don't have messaging access yet.</span>
          </div>
          <div className="relative mb-12">
            <div className="w-40 h-40 bg-[#143481] rounded-[40px] flex items-center justify-center shadow-2xl">
               <img src="/icons/Vector.svg" className="w-20 h-20 brightness-0 invert" alt="Messaging" />
               <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-[#143481] border-[6px] border-[#F8FAFC] flex items-center justify-center">
                 <img src="/icons/restricted_access_icon.svg" className="w-8 h-8" alt="Restricted" />
               </div>
            </div>
          </div>
          <div className="w-full max-w-md">
            {accessStatus === 'none' ? (
              <button onClick={handleRequestAccess} className="w-full py-5 rounded-xl bg-[#143481] text-white text-lg font-semibold flex items-center justify-center gap-4 shadow-lg hover:opacity-90 transition-opacity">
                <Mail size={24} /> Request Messaging Access
              </button>
            ) : (
              <div className="w-full py-4 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] text-[#166534] text-lg font-semibold flex items-center justify-center gap-3">
                <CheckCircle2 size={24} className="text-[#22C55E]" /> Request sent! Wait for admin approval.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#F3F6FB] overflow-hidden p-4 gap-4 font-nunitosans">
      <div className="flex-1 flex flex-col min-w-0 gap-4">
        {/* HEADER */}
        <header className="flex items-center gap-4">
          <button className="h-12 px-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-2 text-[#143481] text-sm font-semibold hover:bg-gray-50 transition-colors">
            <ChevronLeft size={16} /> Back
          </button>
          <div className="relative flex-1">
            <input type="text" placeholder="Search Team" className="w-full h-12 rounded-2xl border border-gray-200 bg-white px-5 text-sm outline-none" />
            <img src="/icons/sort_icon .svg" className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" alt="" />
          </div>
          <input type="email" placeholder="User Email" className="w-[300px] h-12 rounded-2xl border border-gray-200 bg-white px-4 text-sm outline-none" />
          <button className="h-12 px-8 rounded-2xl bg-[#143481] text-white font-semibold shadow-lg hover:opacity-90 transition-opacity">Search</button>
        </header>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Pending Reply" value="3" trend="↑ 2%" icon="clock" />
          <StatCard label="Team Members" value="8" trend="↑ 25%" icon="users" />
          <StatCard label="Open Positions" value="12" trend="↑ 12%" icon="user-plus" />
          <StatCard label="Avg. Response" value="2.5h" trend="↓ 8.9%" icon="users" actionReq />
        </div>

        <div className="flex flex-1 gap-4 min-h-0">
          <aside className="w-[420px] rounded-[28px] bg-white border border-gray-100 shadow-sm p-5 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#A7A9AF] text-[20px] font-semibold">Group</h3>
              <button onClick={() => { setActiveGroupId(''); setViewMode('group'); setIsModalOpen(true); }} className="w-11 h-11 rounded-xl bg-[#143481] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                <Plus size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
              {allContacts.filter(c => c.type === 'group').map(c => (
                <div key={c.id} className="relative group/sidebar-item">
                  <button onClick={() => handleContactClick(c.id, 'group')} className="w-full text-left relative">
                    <ContactItem 
                      name={c.name} 
                      isGroup 
                      isSelected={c.id === activeGroupId && viewMode === 'group'} 
                      avatar={GROUP_AVATAR_URL} 
                      memberCount={c.memberCount} 
                    />
                    {c.unreadCount ? (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
                        {c.unreadCount}
                      </div>
                    ) : null}
                  </button>

                  <div className={`absolute right-2 top-1/2 -translate-y-1/2 transition-opacity z-20 ${activeMenuId === c.id ? 'opacity-100' : 'opacity-0 group-hover/sidebar-item:opacity-100'}`}>
                    <div className="relative">
                      <button onClick={(e) => toggleMenu(e, c.id)} className={`p-1 hover:bg-gray-100 rounded-lg bg-white border border-gray-100 ${activeMenuId === c.id ? 'bg-gray-100' : ''}`}>
                        <MoreVertical size={16} className="text-gray-400" />
                      </button>
                      
                      {activeMenuId === c.id && (
                        <div className="absolute right-0 top-8 w-44 bg-white border border-gray-100 shadow-xl rounded-xl z-50 overflow-hidden">
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              setActiveGroupId(c.id); 
                              setViewMode('group'); 
                              setIsModalOpen(true); 
                              setActiveMenuId(null);
                            }} 
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 border-b border-gray-50"
                          >
                            <Edit3 size={14} /> Edit Info
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50">
                            <UserMinus size={14} /> Members
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <h3 className="text-[#A7A9AF] text-[20px] font-semibold mt-8 mb-4">Direct Message</h3>
              {allContacts.filter(c => c.type === 'individual').map(c => (
                <button key={c.id} onClick={() => handleContactClick(c.id, 'individual')} className="w-full text-left">
                  <ContactItem 
                    name={c.name} 
                    role={c.role} 
                    isSelected={c.id === activeContactId && viewMode === 'individual'} 
                    avatar={getAvatar(c.name)} 
                  />
                </button>
              ))}
            </div>
          </aside>

          <section className="flex-1 rounded-[28px] bg-white border border-gray-100 shadow-sm flex flex-col overflow-hidden">
            <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 bg-gray-50">
                  <img 
                    src={activeContact?.type === 'group' ? GROUP_AVATAR_URL : getAvatar(activeContact?.name || '')} 
                    className="w-full h-full object-cover" 
                    alt="avatar" 
                  />
                </div>
                <div>
                  <h2 className="text-[#143481] text-xl font-semibold">{activeContact?.name}</h2>
                  <p className="text-xs text-gray-400">{activeContact?.email || 'Active now'}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button onClick={() => setViewMode(v => v === 'group' ? 'individual' : 'group')} className="h-12 px-6 rounded-2xl bg-[#143481] text-white flex items-center gap-2 font-semibold hover:opacity-90 transition-opacity">
                  <ArrowLeftRight size={15} /> Switch 
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {(conversations[activeChatId] || []).map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`group relative max-w-[70%] px-6 py-5 text-sm shadow-sm ${msg.isMe ? 'bg-[#EEF2FF] rounded-[26px] rounded-br-none text-[#143481]' : 'bg-[#F5F7FB] rounded-[26px] rounded-tl-none text-gray-600'}`}>
                    {msg.text}
                    {msg.file && (
                      <div className="mt-2 p-2 bg-white/50 rounded-lg flex items-center gap-2 border border-gray-100">
                        <Eye size={14} className="text-[#143481]" /> <span className="text-xs truncate">{msg.file.name}</span>
                      </div>
                    )}
                    
                    <div className={`absolute -top-10 ${msg.isMe ? 'right-0' : 'left-0'} hidden group-hover:flex bg-white shadow-xl rounded-full px-3 py-1.5 gap-3 border border-gray-100 z-50 animate-in fade-in slide-in-from-bottom-2`}>
                      {['👍', '❤️', '🔥', '😂'].map(emoji => (
                        <button 
                          key={emoji} 
                          onClick={() => addReaction(msg.id, emoji)} 
                          className="hover:scale-125 transition-transform text-lg"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`flex items-center gap-3 mt-1 px-1 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{msg.timestamp}</span>
                    <div className="flex gap-1">
                      {msg.reactions.map((r, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => addReaction(msg.id, r.emoji)}
                          className="bg-white border border-gray-100 rounded-full px-2 py-0.5 text-[10px] shadow-sm flex items-center gap-1 hover:bg-gray-50 transition-colors"
                        >
                          {r.emoji} <span className="font-bold text-gray-600">{r.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-4">
                <button onClick={() => fileInputRef.current?.click()} className="hover:opacity-70 transition-opacity shrink-0">
                   <img src="/icons/upload_icon.svg" className="w-10 h-10 opacity-60" alt="attach" />
                </button>
                <input ref={fileInputRef} type="file" hidden onChange={handleFileUpload} />
                <div className="flex-1 flex items-center border border-gray-200 rounded-2xl px-5 bg-white">
                  <input 
                    type="text" 
                    value={messageInput} 
                    onChange={(e) => setMessageInput(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} 
                    placeholder="Type here..." 
                    className="w-full h-14 bg-transparent outline-none text-sm" 
                  />
                  <Smile size={20} className="text-gray-300 ml-2 cursor-pointer hover:text-gray-500" />
                </div>
                <button onClick={() => handleSendMessage()} className="h-14 px-8 rounded-2xl bg-[#143481] text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0">
                    Send <Send size={16} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <aside className="w-[380px] rounded-[32px] bg-white border border-gray-100 shadow-sm flex flex-col overflow-hidden font-nunitosans">
        <div className="px-8 py-1 border-b border-gray-50 flex justify-between items-center bg-white">
          <h3 className="text-[#143481] text-[32px] leading-tight font-semibold">
            Uploaded files ({uploadedFiles.length})
          </h3>
          <img src="/icons/upload_icon.png" className="w-8 h-8 object-contain" alt="upload" />
        </div>

        <div className="flex-1 overflow-y-auto p-1 space-y-1 custom-scrollbar">
          {uploadedFiles.map((file, i) => {
            const style = getFileStyle(file.type);
            return (
              <div key={i} className="flex items-center justify-between p-3 rounded-[24px] bg-[#F7F9FD] transition-all hover:bg-[#F2F6FF] border border-transparent hover:border-gray-100">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 flex items-center justify-center shrink-0">
                    <img src={style.iconPath} alt="" className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#143481] text-lg font-semibold truncate leading-tight">{file.name}</p>
                    <p className="text-gray-400 text-sm font-semibold mt-1">
                      {file.type} File
                    </p>
                  </div>
                </div>
                <button onClick={() => file.url && window.open(file.url, '_blank')} className="w-12 h-12 rounded-full flex items-center justify-center text-[#143481] hover:bg-white transition-all shadow-sm shrink-0">
                  <Eye size={24} />
                </button>
              </div>
            );
          })}
        </div>
      </aside>

      <CreateGroupModal 
        isOpen={isModalOpen} 
        initialData={activeContact?.type === 'group' ? activeContact : null} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={() => setIsModalOpen(false)} 
      />
    </div>
  );
}; 

export default CommunicationView;