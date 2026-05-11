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
  X,
  Mail,
  CheckCircle2,
  AlertCircle,
  MessageSquare
} from 'lucide-react';
import { ContactItem, StatCard } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';
import { mockUsers } from '../Users/userData';

type ReactionType = 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad';
type AccessStatus = 'none' | 'pending' | 'granted';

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

const REACTION_OPTIONS: { type: ReactionType; emoji: string }[] = [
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
  // Simulation State
  const [isAdmin, setIsAdmin] = useState(false); 
  const [accessStatus, setAccessStatus] = useState<AccessStatus>('none');
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [emailSearch, setEmailSearch] = useState('');
  const [contactSearch, setContactSearch] = useState(''); 
  const [groupToEdit, setGroupToEdit] = useState<Contact | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDeleteToast, setShowDeleteToast] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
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
  const [uploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  
  const [conversations] = useState<Record<string, Message[]>>({
    g1: [
      { id: 'm1', text: "Good morning. I've reviewed the report.", isMe: false, sender: 'Solomon Abebe', reactions: JSON.parse(JSON.stringify(emptyReactions)) },
      { id: 'm2', text: "We've completed the core architecture.", isMe: true, sender: 'Hana Tefera', reactions: JSON.parse(JSON.stringify(emptyReactions)) },
    ],
  });

  const activeChatId = viewMode === 'group' ? activeGroupId : activeContactId;
  const activeContact = useMemo(() => allContacts.find((c) => c.id === activeChatId), [allContacts, activeChatId]);

  const filteredContacts = useMemo(() => {
    return allContacts.filter(c => {
      const matchesName = c.name.toLowerCase().includes(contactSearch.toLowerCase());
      const matchesEmail = emailSearch ? c.email?.toLowerCase().includes(emailSearch.toLowerCase()) : true;
      return matchesName && matchesEmail;
    });
  }, [allContacts, contactSearch, emailSearch]);

  const handleRequestAccess = () => setAccessStatus('pending');

  const getFileStyle = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return { iconBg: 'bg-[#FFE6E6]', text: 'text-[#FF4053]', badge: 'bg-[#FF4053]', label: 'PDF' };
    if (t.includes('jpg') || t.includes('png')) return { iconBg: 'bg-[#FFF0DE]', text: 'text-[#FF941E]', badge: 'bg-[#FF941E]', label: 'IMG' };
    return { iconBg: 'bg-[#E9EEF7]', text: 'text-[#143481]', badge: 'bg-[#143481]', label: 'DOC' };
  };

  // --- ACCESS DENIED VIEW (EXPERT ROLE) ---
  if (!isAdmin && accessStatus !== 'granted') {
    return (
      <div className="h-screen w-full bg-[#F8FAFC] flex flex-col p-8 relative">
        {/* Header Section from your screenshot */}
        <div className="flex items-start gap-3 mb-20">
          <div className="w-8 h-8 bg-[#E9EEF7] rounded-lg flex items-center justify-center text-[#143481]">
            <MessageSquare size={18} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-[#143481] font-bold text-sm leading-tight">Messaging</h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-tight">get · Direct Chat · group chat Access</p>
          </div>
        </div>

        {/* Role Toggle for Development */}
        <button 
          onClick={() => setIsAdmin(true)}
          className="absolute top-8 right-8 text-[10px] bg-white border border-gray-200 px-4 py-2 rounded-full text-gray-500 shadow-sm hover:bg-gray-50"
        >
          Dev: Switch to Admin
        </button>

        {/* Central Request Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="max-w-md w-full space-y-12">
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-2 text-[#F28C28] font-bold text-lg">
                <AlertCircle size={22} />
                <span>You don't have messaging access yet.</span>
              </div>
              
              <div className="relative">
                 <div className="w-24 h-24 bg-[#143481] rounded-2xl flex items-center justify-center shadow-2xl">
                    <div className="w-12 flex flex-col gap-2">
                      <div className="w-full h-1.5 bg-white/30 rounded-full" />
                      <div className="w-full h-1.5 bg-white rounded-full" />
                      <div className="w-2/3 h-1.5 bg-white/30 rounded-full" />
                    </div>
                 </div>
                 <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#143481] border-4 border-[#F8FAFC] rounded-full flex items-center justify-center text-white">
                    <Plus size={20} strokeWidth={3} />
                 </div>
              </div>
            </div>

            <div className="pt-4 px-10">
              {accessStatus === 'none' ? (
                <button 
                  onClick={handleRequestAccess}
                  className="w-full py-3.5 bg-[#143481] text-white rounded-lg font-bold flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95"
                >
                  <Mail size={18} />
                  Request Messaging Access
                </button>
              ) : (
                <div className="w-full py-3.5 bg-[#F0FDF4] text-[#166534] border border-[#DCFCE7] rounded-lg font-bold flex items-center justify-center gap-3">
                  <CheckCircle2 size={18} className="text-[#22C55E]" />
                  Request sent! Wait for admin approval.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- ADMIN VIEW ---
  return (
    <div className="flex h-screen w-full bg-[#F1F5F9] text-[#1F2937] overflow-hidden p-2 lg:p-3 relative">
      <button 
          onClick={() => setIsAdmin(false)}
          className="fixed bottom-4 left-4 z-[100] text-[10px] bg-white border border-gray-200 px-3 py-1 rounded-full text-gray-500 shadow-md"
        >
          Dev: Switch to Expert
      </button>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="px-4 py-2 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
              <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-100 rounded-lg font-bold text-xs text-[#143481] shadow-sm">
                <ChevronLeft size={17} strokeWidth={3} /> Back
              </button>
              <div className="relative flex-1">
                <input type="text" value={contactSearch} onChange={(e) => setContactSearch(e.target.value)} placeholder="Search Team" className="w-full h-[40px] bg-white border border-gray-200 rounded-md px-5 text-sm shadow-sm" />
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="email" value={emailSearch} onChange={(e) => setEmailSearch(e.target.value)} placeholder="User Email" className="w-[250px] h-[40px] bg-white border border-gray-200 rounded-md px-3 text-xs" />
              <button className="h-[40px] px-6 bg-[#143481] text-white rounded-md font-bold text-sm shadow-md">Search</button>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col gap-2 px-2 py-1 min-h-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 shrink-0 mt-2">
            <StatCard label="Pending Reply" value="3" trend="↑ 2%" icon="clock" />
            <StatCard label="Team Members" value={mockUsers.length.toString()} trend="↑ 25%" icon="users" />
            <StatCard label="Open Positions" value="12" trend="↑ 12%" icon="user-plus" />
            <StatCard label="Avg. Response" value="2.5h" trend="↓ 8.9%" icon="users" actionReq />
          </div>

          <div className="flex flex-1 gap-3 min-h-0 shrink-0 p-2 py-1">
            <aside className="w-[260px] bg-white rounded-xl p-2 shadow-sm border border-gray-100 flex flex-col shrink-0">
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
              <div className="px-6 py-4 flex justify-between items-center border-b border-gray-50 shrink-0">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                    <img src={getAvatar(activeContact?.name || '')} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#143481]">{activeContact?.name}</h2>
                    <p className="text-[10px] text-gray-400 font-medium">{activeContact?.email || 'user@example.com'}</p>
                  </div>
                </div>
                <button onClick={() => setViewMode(v => v === 'group' ? 'individual' : 'group')} className="bg-[#143481] text-white px-4 py-2 rounded-md flex items-center gap-2 text-xs font-bold shadow-lg">
                  <ArrowLeftRight size={14} /> Switch
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white custom-scrollbar">
                {(conversations[activeChatId] || []).map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} group`}>
                    <div className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} items-end gap-3`}>
                      {!msg.isMe && <div className="w-8 h-8 rounded-full overflow-hidden shrink-0"><img src={getAvatar(msg.sender || '')} className="w-full h-full object-cover" /></div>}
                      <div className={`max-w-[100%] text-[11px] font-medium px-4 py-3 shadow-sm ${msg.isMe ? 'bg-[#E9EEF7] text-[#1F2937] rounded-[18px] rounded-br-none' : 'bg-[#F1F5F9] text-[#1F2937] rounded-[18px] rounded-tl-none'}`}>
                        {msg.text}
                      </div>
                      {msg.isMe && <div className="w-8 h-8 rounded-full border-2 border-blue-500 overflow-hidden shrink-0"><img src={getAvatar('Hana Tefera')} className="w-full h-full object-cover" /></div>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white border-t border-gray-50"> 
                <div className="flex items-center gap-3">
                  <Paperclip size={20} className="text-slate-400 rotate-45 cursor-pointer hover:text-slate-600" />
                  <div className="flex-1 bg-white border border-slate-200 rounded-[12px] px-3 shadow-sm">
                    <input className="w-full h-10 bg-transparent text-xs outline-none" placeholder="Type here..." />
                  </div>
                  <button className="h-9 px-6 rounded-[8px] bg-[#143481] text-white text-xs font-semibold shadow-md active:scale-95">Send</button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <aside className="w-[320px] bg-[#F1F5F9] flex flex-col shrink-0 px-2 pb-2">
        <div className="flex-1 bg-white rounded-[24px] shadow-sm flex flex-col overflow-hidden">
          <div className="px-6 py-6 shrink-0 border-b border-gray-50">
            <h3 className="text-base font-bold text-[#143481]">Uploaded files ({uploadedFiles.length})</h3>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 custom-scrollbar">
            {uploadedFiles.map((file, i) => {
              const style = getFileStyle(file.type);
              return (
                <div key={i} className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#F8FAFF] group border border-transparent hover:border-blue-100 transition-all">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-12 h-9 ${style.iconBg} rounded-lg flex items-center justify-center relative`}>
                      {file.type.match(/jpg|png/i) ? <ImageIcon className={style.text} size={18} /> : <FileText className={style.text} size={18} />}
                      <div className={`absolute -bottom-1 -right-1 text-[7px] font-black text-white px-1.5 py-0.5 rounded-md ${style.badge}`}>{style.label}</div>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-[#143481] truncate">{file.name}</p>
                      <p className="text-[9px] font-bold text-gray-400 uppercase">{file.size}</p>
                    </div>
                  </div>
                  <button className="w-8 h-8 flex items-center justify-center text-[#143481] hover:bg-white rounded-full border border-transparent hover:border-gray-100 shadow-sm transition-all">
                    <Eye size={16} />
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