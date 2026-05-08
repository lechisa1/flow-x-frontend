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
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Mail
} from 'lucide-react';
import { ContactItem, StatCard } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';
import { mockUsers } from '../Users/userData';

// --- Types & Constants ---
type AccessStatus = 'none' | 'pending' | 'approved';
type ReactionType = 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad';

interface Message {
  id: string;
  text: string;
  isMe: boolean;
  sender?: string;
  likeCount: number;
  dislikeCount: number;
  userSelection: 'like' | 'dislike' | null;
  reactions?: Record<ReactionType, number>;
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

const emptyReactions: Record<ReactionType, number> = {
  heart: 0, fire: 0, laugh: 0, thumbsup: 0, surprised: 0, sad: 0
};

const CommunicationView: React.FC = () => {
  // --- ACCESS CONTROL STATE ---
  const [messagingAccess, setMessagingAccess] = useState<AccessStatus>('none');
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // --- UI STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [emailSearch, setEmailSearch] = useState('');
  const [contactSearch, setContactSearch] = useState(''); 
  const [groupToEdit, setGroupToEdit] = useState<Contact | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDeleteToast, setShowDeleteToast] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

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

  const firstUserId = mockUsers[0]?.id ? String(mockUsers[0].id) : 'u1';
  const [activeContactId, setActiveContactId] = useState(firstUserId);
  const [activeGroupId, setActiveGroupId] = useState('g1');
  const [viewMode, setViewMode] = useState<'individual' | 'group'>('group');
  
  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  
  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    ['g1']: [
      { id: 'm1', text: "Good morning. I've reviewed the initial report on the AI Communication Platform. Can you brief me on the current progress?", isMe: false, sender: 'Solomon Abebe', likeCount: 0, dislikeCount: 0, userSelection: null, reactions: { ...emptyReactions } },
      { id: 'm2', text: "Good morning, Dr. Hana. Yes, we've completed the core architecture design and finalized the main modules: hierarchical chat, document sharing, and reporting.", isMe: true, sender: 'Hana Tefera', likeCount: 0, dislikeCount: 0, userSelection: null, reactions: { ...emptyReactions } },
      { id: 'm3', text: "That's good. How does the hierarchical communication flow work in practice?", isMe: false, sender: 'Solomon Abebe', likeCount: 0, dislikeCount: 0, userSelection: null, reactions: { ...emptyReactions } },
      { id: 'm4', text: "Each user is assigned a level (e.g., Director, Manager, Expert). Communication follows structured channels—employees can initiate chats based on role permissions, ensuring controlled and traceable information flow.", isMe: true, sender: 'Hana Tefera', likeCount: 0, dislikeCount: 0, userSelection: null, reactions: { ...emptyReactions } }
    ],
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeContact = useMemo(() => {
    const searchId = viewMode === 'individual' ? activeContactId : activeGroupId;
    return allContacts.find((c) => c.id === searchId);
  }, [allContacts, activeContactId, activeGroupId, viewMode]);

  const filteredContacts = useMemo(() => {
    return allContacts.filter(c => {
      const matchesName = c.name.toLowerCase().includes(contactSearch.toLowerCase());
      const matchesEmail = emailSearch ? c.email?.toLowerCase().includes(emailSearch.toLowerCase()) : true;
      return matchesName && matchesEmail;
    });
  }, [allContacts, contactSearch, emailSearch]);

  const groupContacts = filteredContacts.filter((c) => c.type === 'group');
  const directContacts = filteredContacts.filter((c) => c.type === 'individual');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: FileItem[] = Array.from(files).map(file => ({
      name: file.name,
      type: file.type || file.name.split('.').pop() || 'unknown',
      size: `${(file.size / 1024).toFixed(1)} KB`,
      url: URL.createObjectURL(file)
    }));

    setUploadedFiles(prev => [...newFiles, ...prev]);
    
    const currentId = viewMode === 'group' ? activeGroupId : activeContactId;
    const fileMessage: Message = {
      id: Date.now().toString(),
      text: `Uploaded file: ${newFiles[0].name}`,
      isMe: true,
      sender: 'Hana Tefera',
      likeCount: 0, dislikeCount: 0, userSelection: null,
      reactions: { ...emptyReactions }
    };
    setConversations(prev => ({
      ...prev,
      [currentId]: [...(prev[currentId] || []), fileMessage]
    }));
  };

  const handleToggleViewMode = () => {
    setViewMode(prev => (prev === 'group' ? 'individual' : 'group'));
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    const currentId = viewMode === 'group' ? activeGroupId : activeContactId;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageInput,
      isMe: true,
      sender: 'Hana Tefera',
      likeCount: 0, dislikeCount: 0, userSelection: null,
      reactions: { ...emptyReactions }
    };
    setConversations(prev => ({
      ...prev,
      [currentId]: [...(prev[currentId] || []), newMessage]
    }));
    setMessageInput('');
  };

  const handleViewFile = (file: FileItem) => {
    if (file.url) {
        window.open(file.url, '_blank');
    } else {
        alert(`Previewing: ${file.name}\n(Mock URL: content would load here)`);
    }
  };

  const handleEmailSearchSubmit = () => {
    const match = allContacts.find(c => c.email?.toLowerCase() === emailSearch.toLowerCase());
    if (match) {
        if (match.type === 'group') {
            setActiveGroupId(match.id);
            setViewMode('group');
        } else {
            setActiveContactId(match.id);
            setViewMode('individual');
        }
    }
  };

  const getFileStyle = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return { iconBg: 'bg-[#FFE6E6]', text: 'text-[#FF4053]', badge: 'bg-[#FF4053]', label: '.PDF', meta: 'Pdf File' };
    if (t.includes('jpg') || t.includes('png') || t.includes('jpeg')) return { iconBg: 'bg-[#FFF0DE]', text: 'text-[#FF941E]', badge: 'bg-[#FF941E]', label: '.JPG', meta: 'Image' };
    return { iconBg: 'bg-[#E9EEF7]', text: 'text-[#143481]', badge: 'bg-[#143481]', label: '.DOCX', meta: 'Document' };
  };

  const handleEditGroup = (group: Contact) => {
    setGroupToEdit(group);
    setIsModalOpen(true);
    setActiveMenuId(null);
  };

  const triggerDeleteConfirm = (id: string) => {
    setItemToDelete(id);
    setShowDeleteToast(true);
    setActiveMenuId(null);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      setAllContacts(prev => prev.filter(c => c.id !== itemToDelete));
      setShowDeleteToast(false);
      setItemToDelete(null);
    }
  };

  if (messagingAccess !== 'approved') {
    return (
      <div className="flex h-screen w-full bg-[#FBFBFB] items-center justify-center p-4 relative overflow-hidden">
        <button 
          onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
          className="absolute top-6 right-6 p-3 bg-white border border-gray-100 rounded-full shadow-sm text-gray-300 hover:text-[#143481] transition-all"
        >
          <ShieldCheck size={20} />
        </button>

        {isAdminPanelOpen && (
          <div className="absolute top-20 right-6 bg-white border border-gray-100 shadow-2xl rounded-2xl p-4 z-50">
            <button 
              onClick={() => { setMessagingAccess('approved'); setIsAdminPanelOpen(false); }}
              className="w-full py-2 px-4 bg-[#143481] text-white text-xs font-bold rounded-lg"
            >
              Simulate Admin Approval
            </button>
          </div>
        )}

        <div className="flex flex-col items-center max-w-4xl w-full text-center">
          <div className="flex items-center gap-2 mb-20 self-start absolute top-10 left-10">
            <div className="w-8 h-8 bg-[#FFF0DE] rounded-lg flex items-center justify-center text-[#FF941E]">
              <MessageSquare size={18} fill="currentColor" />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="text-sm font-black text-[#143481] uppercase tracking-tighter">Messaging</span>
              <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">get • Direct Chat • group chat Access</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-[#FF941E] rounded-full flex items-center justify-center text-white font-bold text-lg">!</div>
            <h2 className="text-2xl font-bold text-[#FF941E]">You don't have messaging access yet.</h2>
          </div>

          <div className="mb-10 relative">
             <div className="w-24 h-24 bg-[#143481] rounded-[24px] flex items-center justify-center shadow-xl">
               <MessageSquare size={48} className="text-white" />
             </div>
             <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#143481] border-4 border-[#FBFBFB] rounded-full flex items-center justify-center text-white">
                <Plus size={20} strokeWidth={3} />
             </div>
          </div>

          {messagingAccess === 'none' ? (
            <button 
              onClick={() => setMessagingAccess('pending')}
              className="flex items-center gap-3 bg-[#143481] text-white px-10 py-4 rounded-xl font-bold text-sm shadow-xl active:scale-95 transition-transform"
            >
              <Mail size={18} />
              Request Messaging Access
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-[#F0FDF4] border border-[#DCFCE7] text-[#15803D] px-10 py-4 rounded-xl font-bold text-sm shadow-sm">
              <CheckCircle2 size={18} className="text-[#22C55E]" />
              Request sent! Wait for admin approval.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#F1F5F9] text-[#1F2937] overflow-hidden p-4 lg:p-6 relative">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        multiple 
        onChange={handleFileUpload} 
      />

      {showDeleteToast && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-[#FF4053] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-6 animate-in zoom-in duration-200">
            <div className="flex flex-col">
              <span className="font-bold text-lg">Delete this group?</span>
              <span className="text-sm opacity-90">This action cannot be undone.</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowDeleteToast(false)} className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-white text-[#FF4053] hover:bg-gray-100 rounded-lg font-bold shadow-lg transition">Delete</button>
            </div>
          </div>
        </div>
      )}

      <CreateGroupModal
        isOpen={isModalOpen}
        initialData={groupToEdit}
        onClose={() => { setIsModalOpen(false); setGroupToEdit(null); }}
        onConfirm={() => setIsModalOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="px-8 py-4 shrink-0 bg-[#F1F5F9]">
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-6 flex-1 max-w-xl">
              <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-100 rounded-lg font-bold text-xs shadow-sm text-[#143481] shrink-0">
                <ChevronLeft size={17} strokeWidth={3} /> Back
              </button>
              <div className="relative flex-1">
                <input 
                    type="text" 
                    value={contactSearch}
                    onChange={(e) => setContactSearch(e.target.value)}
                    placeholder="Search Team" 
                    className="w-full h-[43px] bg-white border border-gray-200 rounded-md px-5 text-sm outline-none shadow-sm" 
                />
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative min-w-[500px]">
                <span className="absolute -top-2 left-3 px-1 bg-[#F1F5F9] text-[9px] font-bold text-gray-500 z-10 uppercase">User Email</span>
                <input 
                    type="email" 
                    value={emailSearch} 
                    onChange={(e) => setEmailSearch(e.target.value)} 
                    placeholder="Email" 
                    className="w-full h-[43px] bg-white border border-gray-200 rounded-md px-3 text-xs outline-none" 
                />
              </div>
              <button onClick={handleEmailSearchSubmit} className="h-[43px] px-6 text-white rounded-md font-semibold text-sm shadow-md bg-[#143481]">Search</button>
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

          <div className="flex flex-1 gap-6 min-h-0 px-1 py-10 p-8">
            <aside className="w-[280px] bg-white rounded-xl p-2 shadow-sm border border-gray-100 flex flex-col shrink-0">
              <div className="flex items-center justify-between mb-3 px-1 shrink-0">
                <h3 className="text-lg text-[#A7A9AF] font-semibold">Group</h3>
                <button onClick={() => setIsModalOpen(true)} className="p-2 text-white rounded-md bg-[#143481] hover:bg-[#0f2761] transition"><Plus size={14} /></button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {groupContacts.map((c) => (
                  <div key={c.id} className="relative group/item mb-1">
                    <button onClick={() => { setActiveGroupId(c.id); setViewMode('group'); }} className="w-full text-left">
                      <ContactItem name={c.name} isGroup isSelected={c.id === activeGroupId && viewMode === 'group'} avatar={getAvatar(c.name, true)} memberCount={c.memberCount} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === c.id ? null : c.id); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-[#143481]"
                    >
                      <MoreVertical size={16} />
                    </button>
                    {activeMenuId === c.id && (
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-100 shadow-xl rounded-xl p-1 flex flex-col min-w-[120px]">
                        <button onClick={() => handleEditGroup(c)} className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#143481] hover:bg-gray-50 rounded-lg"><Edit2 size={14} /> Edit</button>
                        <button onClick={() => triggerDeleteConfirm(c.id)} className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#FF4053] hover:bg-red-50 rounded-lg"><Trash2 size={14} /> Delete</button>
                      </div>
                    )}
                  </div>
                ))}
                <h3 className="text-lg text-[#A7A9AF] font-semibold my-3 px-1">Direct Message</h3>
                {directContacts.map((c) => (
                  <button key={c.id} onClick={() => { setActiveContactId(c.id); setViewMode('individual'); }} className="w-full text-left mb-1">
                    <ContactItem name={c.name} role={c.role} isSelected={c.id === activeContactId && viewMode === 'individual'} avatar={getAvatar(c.name)} />
                  </button>
                ))}
                {filteredContacts.length === 0 && (
                    <p className="text-[10px] text-gray-400 text-center mt-4">No results found</p>
                )}
              </div>
            </aside>

            <section className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col min-h-0 overflow-hidden">
              <div className="px-8 py-6 flex justify-between items-center border-b border-gray-50 shrink-0">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                    <img src={getAvatar(activeContact?.name || '')} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#143481] leading-none">{activeContact?.name}</h2>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium">{activeContact?.email || 'SolomonAbebea.aii@gov.et'}</p>
                  </div>
                </div>
                <button 
                  onClick={handleToggleViewMode}
                  className="bg-[#143481] hover:bg-[#0f2761] transition-colors text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-bold shadow-lg"
                >
                  <ArrowLeftRight size={16} /> {viewMode === 'group' ? 'Switch' : 'Switch'}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-white p-10 space-y-8 custom-scrollbar">
                {(conversations[viewMode === 'group' ? activeGroupId : activeContactId] || []).map((msg) => (
                  <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} items-end gap-3`}> 
                    {!msg.isMe && (
                       <div className="w-10 h-10 rounded-full bg-blue-50 overflow-hidden shrink-0">
                          <img src={getAvatar(msg.sender || '')} className="w-full h-full object-cover" alt="" />
                       </div>
                    )}
                    <div className={`max-w-[55%] text-xs font-medium leading-relaxed shadow-sm px-6 py-5 ${
                      msg.isMe 
                        ? 'bg-[#E9EEF7] text-[#1F2937] rounded-[24px] rounded-br-none' 
                        : 'bg-[#F1F5F9] text-[#1F2937] rounded-[24px] rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    {msg.isMe && <div className="w-10 h-10 rounded-full border-2 border-blue-500 shrink-0 overflow-hidden">
                         <img src={getAvatar('Hana Tefera')} className="w-full h-full object-cover" alt="" />
                    </div>}
                  </div>
                ))}
              </div>

              <div className="p-6 bg-white">
                <div className="flex items-center gap-4">
                  <div 
                    className="p-2 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Paperclip size={24} className="text-slate-400 rotate-45" />
                  </div>

                  <div className="flex-1 bg-white border border-slate-200 rounded-[14px] px-4 shadow-sm">
                    <input 
                      value={messageInput} 
                      onChange={(e) => setMessageInput(e.target.value)} 
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} 
                      className="w-full h-12 bg-transparent text-sm outline-none font-medium text-gray-700" 
                      placeholder="Type here..." 
                    />
                  </div>

                  <button 
                    onClick={handleSendMessage} 
                    className="h-10 px-8 rounded-[8px] bg-[#143481] text-white text-sm font-semibold transition-transform active:scale-95"
                  >
                    Send
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* --- CORRECTED UPLOADED FILES CARD --- */}
      <aside className="w-[380px] bg-[#F1F5F9] flex flex-col shrink-0 px-4 pb-4">
        <div className="flex-1 bg-white rounded-[24px] shadow-sm flex flex-col overflow-hidden">
          <div className="px-8 py-8 shrink-0">
            <h3 className="text-lg font-bold text-[#143481]">Uploaded files ({uploadedFiles.length} Files)</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar px-3 pb-10 space-y-2">
            {uploadedFiles.map((file, i) => {
              const style = getFileStyle(file.type);
              return (
                <div key={i} className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#F8FAFF] border border-gray-50 group hover:border-[#143481]/20 transition-all">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`w-14 h-10 ${style.iconBg} rounded-xl flex items-center justify-center shrink-0 relative`}>
                      {file.type.match(/jpg|png|jpeg/i) ? <ImageIcon className={style.text} size={24} /> : <FileText className={style.text} size={24} />}
                      <div className={`absolute -bottom-1 -right-1 text-[8px] font-black text-white px-2 py-0.5 rounded-md ${style.badge}`}>{style.label}</div>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-[#143481] truncate">{file.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mt-0.5 tracking-wider">{style.meta}</p>
                    </div>
                  </div>
                  <button 
                      onClick={() => handleViewFile(file)}
                      className="w-10 h-10 flex items-center justify-center text-[#143481] hover:bg-white rounded-full transition-all border border-transparent hover:border-gray-100"
                  >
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