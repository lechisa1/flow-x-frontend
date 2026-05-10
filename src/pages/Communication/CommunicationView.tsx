import React, { useRef, useState, useMemo } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  Eye,
  FileText,
  ImageIcon,
  Paperclip,
  Plus,
  MoreVertical,
  Edit2,
  Trash2,
  Reply,
  Smile,
  X
} from 'lucide-react';
import { ContactItem, StatCard } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';
import { mockUsers } from '../Users/userData';

// --- Types ---
type ReactionType = 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad';

interface Message {
  id: string;
  text: string;
  isMe: boolean;
  sender?: string;
  replyTo?: string;
  reactions: Record<ReactionType, string[]>; 
}

interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group';
  role?: string;
  memberCount?: number;
  email?: string;
}

interface FileItem {
  name: string;
  type: string;
  size?: string;
  url?: string;
}

const REACTION_OPTIONS: { type: ReactionType; emoji: string }[] = 
[
  { type: 'heart', emoji: '❤️' },
  { type: 'fire', emoji: '🔥' },
  { type: 'laugh', emoji: '😂' },
  { type: 'thumbsup', emoji: '👍' },
  { type: 'surprised', emoji: '😲' },
  { type: 'sad', emoji: '😢' },
];

const emptyReactions: Record<ReactionType, string[]> = {
  heart: [], fire: [], laugh: [], thumbsup: [], surprised: [], sad: []
};

const CommunicationView: React.FC = () => {
  // --- UI & Modal State ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [emailSearch, setEmailSearch] = useState('');
  const [contactSearch, setContactSearch] = useState(''); 
  const [groupToEdit, setGroupToEdit] = useState<Contact | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDeleteToast, setShowDeleteToast] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  
  // --- Messaging State ---
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [activeReactionPicker, setActiveReactionPicker] = useState<string | null>(null);
  
  const MY_USER_ID = "u-hana";
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [allContacts, setAllContacts] = useState<Contact[]>(() => {
    const groups = (mockContacts as Contact[]).filter(c => c.type === 'group');
    const individuals = (mockUsers as any[]).map((u) => ({
      id: String(u.id),
      name: u.name,
      type: 'individual' as const,
      role: u.role || 'Expert',
      email: u.email
    }));
    return [...groups, ...individuals];
  });

  const [activeContactId, setActiveContactId] = useState('u1');
  const [activeGroupId, setActiveGroupId] = useState('g1');
  const [viewMode, setViewMode] = useState<'individual' | 'group'>('group');
  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  
  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    g1: [
      { id: 'm1', text: "Good morning. I've reviewed the report.", isMe: false, sender: 'Solomon Abebe', reactions: JSON.parse(JSON.stringify(emptyReactions)) },
      { id: 'm2', text: "We've completed the core architecture.", isMe: true, sender: 'Hana Tefera', reactions: JSON.parse(JSON.stringify(emptyReactions)) },
    ],
  });

  // --- Helpers ---
  const activeChatId = viewMode === 'group' ? activeGroupId : activeContactId;

  const activeContact = useMemo(() => {
    return allContacts.find((c) => c.id === activeChatId);
  }, [allContacts, activeChatId]);

  const filteredContacts = useMemo(() => {
    return allContacts.filter(c => {
      const matchesName = c.name.toLowerCase().includes(contactSearch.toLowerCase());
      const matchesEmail = emailSearch ? c.email?.toLowerCase().includes(emailSearch.toLowerCase()) : true;
      return matchesName && matchesEmail;
    });
  }, [allContacts, contactSearch, emailSearch]);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageInput,
      isMe: true,
      sender: 'Hana Tefera',
      replyTo: replyingTo?.id,
      reactions: JSON.parse(JSON.stringify(emptyReactions))
    };
    setConversations(prev => ({ ...prev, [activeChatId]: [...(prev[activeChatId] || []), newMessage] }));
    setMessageInput('');
    setReplyingTo(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles: FileItem[] = Array.from(files).map(file => ({
      name: file.name,
      type: file.type || 'unknown',
      size: `${(file.size / 1024).toFixed(1)} KB`,
      url: URL.createObjectURL(file)
    }));
    setUploadedFiles(prev => [...newFiles, ...prev]);
  };

  const handleReact = (messageId: string, type: ReactionType) => {
    setConversations(prev => {
      const chat = [...(prev[activeChatId] || [])];
      const idx = chat.findIndex(m => m.id === messageId);
      if (idx === -1) return prev;

      const msg = { ...chat[idx], reactions: { ...chat[idx].reactions } };
      const current = msg.reactions[type] || [];
      msg.reactions[type] = current.includes(MY_USER_ID) 
        ? current.filter(id => id !== MY_USER_ID) 
        : [...current, MY_USER_ID];

      chat[idx] = msg;
      return { ...prev, [activeChatId]: chat };
    });
    setActiveReactionPicker(null);
  };

  const getFileStyle = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return { iconBg: 'bg-[#FFE6E6]', text: 'text-[#FF4053]', badge: 'bg-[#FF4053]', label: 'PDF' };
    if (t.includes('jpg') || t.includes('png')) return { iconBg: 'bg-[#FFF0DE]', text: 'text-[#FF941E]', badge: 'bg-[#FF941E]', label: 'IMG' };
    return { iconBg: 'bg-[#E9EEF7]', text: 'text-[#143481]', badge: 'bg-[#143481]', label: 'DOC' };
  };

  return (
    <div className="flex h-screen w-full bg-[#F1F5F9] text-[#1F2937] overflow-hidden p-4 lg:p-6 relative">
      <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleFileUpload} />

      {showDeleteToast && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-[#FF4053] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-6">
            <span className="font-bold">Delete this group?</span>
            <div className="flex gap-2">
              <button onClick={() => setShowDeleteToast(false)} className="px-4 py-2 bg-white/20 rounded-lg">Cancel</button>
              <button onClick={() => { setAllContacts(p => p.filter(c => c.id !== itemToDelete)); setShowDeleteToast(false); }} className="px-4 py-2 bg-white text-[#FF4053] rounded-lg font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}

      <CreateGroupModal isOpen={isModalOpen} initialData={groupToEdit} onClose={() => { setIsModalOpen(false); setGroupToEdit(null); }} onConfirm={() => setIsModalOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="px-8 py-4 shrink-0">
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-6 flex-1 max-w-xl">
              <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-100 rounded-lg font-bold text-xs text-[#143481] shadow-sm">
                <ChevronLeft size={17} strokeWidth={3} /> Back
              </button>
              <div className="relative flex-1">
                <input type="text" value={contactSearch} onChange={(e) => setContactSearch(e.target.value)} placeholder="Search Team" className="w-full h-[43px] bg-white border border-gray-200 rounded-md px-5 text-sm shadow-sm" />
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="email" value={emailSearch} onChange={(e) => setEmailSearch(e.target.value)} placeholder="User Email" className="w-[300px] h-[43px] bg-white border border-gray-200 rounded-md px-3 text-xs" />
              <button className="h-[43px] px-6 bg-[#143481] text-white rounded-md font-bold text-sm shadow-md">Search</button>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col gap-6 px-2 pb-6 min-h-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 shrink-0 mt-4">
            <StatCard label="Pending Reply" value="3" trend="↑ 2%" icon="clock" />
            <StatCard label="Team Members" value={mockUsers.length.toString()} trend="↑ 25%" icon="users" />
            <StatCard label="Open Positions" value="12" trend="↑ 12%" icon="user-plus" />
            <StatCard label="Avg. Response" value="2.5h" trend="↓ 8.9%" icon="users" actionReq />
          </div>

          <div className="flex flex-1 gap-6 min-h-0 p-8">
            <aside className="w-[280px] bg-white rounded-xl p-2 shadow-sm border border-gray-100 flex flex-col shrink-0">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-lg text-[#A7A9AF] font-semibold">Group</h3>
                <button onClick={() => setIsModalOpen(true)} className="p-2 bg-[#143481] text-white rounded-md"><Plus size={14}/></button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {filteredContacts.filter(c => c.type === 'group').map(c => (
                  <div key={c.id} className="relative group/item mb-1">
                    <button onClick={() => { setActiveGroupId(c.id); setViewMode('group'); }} className="w-full text-left">
                      <ContactItem name={c.name} isGroup isSelected={c.id === activeGroupId && viewMode === 'group'} avatar={getAvatar(c.name, true)} memberCount={c.memberCount} />
                    </button>
                    <button onClick={() => setActiveMenuId(activeMenuId === c.id ? null : c.id)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400"><MoreVertical size={16}/></button>
                    {activeMenuId === c.id && (
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-100 shadow-xl rounded-xl p-1 min-w-[120px]">
                        <button onClick={() => { setGroupToEdit(c); setIsModalOpen(true); setActiveMenuId(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#143481] hover:bg-gray-50 rounded-lg"><Edit2 size={14}/> Edit</button>
                        <button onClick={() => { setItemToDelete(c.id); setShowDeleteToast(true); setActiveMenuId(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#FF4053] hover:bg-red-50 rounded-lg"><Trash2 size={14}/> Delete</button>
                      </div>
                    )}
                  </div>
                ))}
                <h3 className="text-lg text-[#A7A9AF] font-semibold my-3 px-1">Direct Message</h3>
                {filteredContacts.filter(c => c.type === 'individual').map(c => (
                  <button key={c.id} onClick={() => { setActiveContactId(c.id); setViewMode('individual'); }} className="w-full text-left mb-1">
                    <ContactItem name={c.name} role={c.role} isSelected={c.id === activeContactId && viewMode === 'individual'} avatar={getAvatar(c.name)} />
                  </button>
                ))}
              </div>
            </aside>

            <section className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col min-h-0 overflow-hidden">
              <div className="px-8 py-6 flex justify-between items-center border-b border-gray-50 shrink-0">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                    <img src={getAvatar(activeContact?.name || '')} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#143481]">{activeContact?.name}</h2>
                    <p className="text-[10px] text-gray-400 font-medium">{activeContact?.email || 'user@example.com'}</p>
                  </div>
                </div>
                <button onClick={() => setViewMode(v => v === 'group' ? 'individual' : 'group')} className="bg-[#143481] text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-bold shadow-lg">
                  <ArrowLeftRight size={16} /> Switch
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-white custom-scrollbar">
                {(conversations[activeChatId] || []).map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} group`}>
                    {msg.replyTo && <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-1 italic"><Reply size={10}/> Replying</div>}
                    <div className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} items-end gap-3`}>
                      {!msg.isMe && <div className="w-10 h-10 rounded-full bg-blue-50 overflow-hidden shrink-0"><img src={getAvatar(msg.sender || '')} className="w-full h-full object-cover" alt="" /></div>}
                      <div className="relative">
                        <div className={`max-w-[100%] text-xs font-medium px-6 py-5 shadow-sm ${msg.isMe ? 'bg-[#E9EEF7] text-[#1F2937] rounded-[24px] rounded-br-none' : 'bg-[#F1F5F9] text-[#1F2937] rounded-[24px] rounded-tl-none'}`}>
                          {msg.text}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {REACTION_OPTIONS.map(opt => {
                              const count = msg.reactions[opt.type]?.length || 0;
                              if (count === 0) return null;
                              return (
                                <button key={opt.type} onClick={() => handleReact(msg.id, opt.type)} className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] border ${msg.reactions[opt.type].includes(MY_USER_ID) ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'}`}>
                                  <span>{opt.emoji}</span><span className="font-bold">{count}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <div className={`absolute top-0 ${msg.isMe ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity`}>
                          <button onClick={() => setReplyingTo(msg)} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400"><Reply size={14} /></button>
                          <div className="relative">
                            <button onClick={() => setActiveReactionPicker(activeReactionPicker === msg.id ? null : msg.id)} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400"><Smile size={14} /></button>
                            {activeReactionPicker === msg.id && (
                              <div className={`absolute bottom-full mb-2 ${msg.isMe ? 'right-0' : 'left-0'} bg-white shadow-xl border border-gray-100 rounded-full p-1 flex gap-1 z-50`}>
                                {REACTION_OPTIONS.map(opt => (
                                  <button key={opt.type} onClick={() => handleReact(msg.id, opt.type)} className="hover:scale-125 p-1 text-lg">{opt.emoji}</button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {msg.isMe && <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden shrink-0"><img src={getAvatar('Hana Tefera')} className="w-full h-full object-cover" alt="" /></div>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white">
                {replyingTo && (
                  <div className="flex items-center justify-between bg-gray-50 px-4 py-2 border-t border-x rounded-t-xl">
                    <span className="text-[11px] font-bold text-[#143481] italic">Replying to: "{replyingTo.text}"</span>
                    <button onClick={() => setReplyingTo(null)} className="text-gray-400"><X size={14}/></button>
                  </div>
                )}
                <div className={`flex items-center gap-4 ${replyingTo ? 'border-x border-b rounded-b-xl p-2' : ''}`}>
                  <div onClick={() => fileInputRef.current?.click()} className="p-2 cursor-pointer hover:bg-gray-100 rounded-full transition-colors">
                    <Paperclip size={24} className="text-slate-400 rotate-45" />
                  </div>
                  <div className="flex-1 bg-white border border-slate-200 rounded-[14px] px-4 shadow-sm">
                    <input value={messageInput} onChange={(e) => setMessageInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} className="w-full h-12 bg-transparent text-sm outline-none font-medium" placeholder="Type here..." />
                  </div>
                  <button onClick={handleSendMessage} className="h-10 px-8 rounded-[8px] bg-[#143481] text-white text-sm font-semibold shadow-md active:scale-95">Send</button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <aside className="w-[380px] bg-[#F1F5F9] flex flex-col shrink-0 px-4 pb-4">
        <div className="flex-1 bg-white rounded-[24px] shadow-sm flex flex-col">
          <div className="px-8 py-8 shrink-0">
            <h3 className="text-lg font-bold text-[#143481]">Uploaded files ({uploadedFiles.length} Files)</h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar px-3 pb-10 space-y-2">
            {uploadedFiles.map((file, i) => {
              const style = getFileStyle(file.type);
              return (
                <div key={i} className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#F8FAFF] group hover:border-[#143481]/20 border border-transparent transition-all">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`w-14 h-10 ${style.iconBg} rounded-xl flex items-center justify-center shrink-0 relative`}>
                      {file.type.match(/jpg|png/i) ? <ImageIcon className={style.text} size={24} /> : <FileText className={style.text} size={24} />}
                      <div className={`absolute -bottom-1 -right-1 text-[8px] font-black text-white px-2 py-0.5 rounded-md ${style.badge}`}>{style.label}</div>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-[#143481] truncate">{file.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{file.size}</p>
                    </div>
                  </div>
                  <button onClick={() => file.url && window.open(file.url, '_blank')} className="w-10 h-10 flex items-center justify-center text-[#143481] hover:bg-white rounded-full border border-transparent hover:border-gray-100 transition-all">
                    <Eye size={20} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CommunicationView;