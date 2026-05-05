import React, { useState, useRef } from 'react';
import { 
  ChevronLeft, Eye, Paperclip, Send, 
  ThumbsUp, ThumbsDown, Reply, X, 
  PlusCircle, Repeat, Edit2, Trash2 
} from 'lucide-react';
import { StatCard, ChatBubble, ContactItem } from './CommunicationComponents';
import CreateGroupModal from './CreateGroupModal';
import { getAvatar } from './avatarHelper';
import { mockContacts, mockUploadedFiles } from './mockData';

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
  replyTo?: {
    text: string;
    sender: string;
  };
}

interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group';
  role?: string;
  memberCount?: number;
}

interface FileItem {
  name: string;
  type: string;
  size?: string;
  date?: string;
  url?: string;
}

const CommunicationView: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  
  const [allContacts, setAllContacts] = useState<Contact[]>(mockContacts as Contact[]);
  const [activeContactId, setActiveContactId] = useState(allContacts[0]?.id || 'g1');

  // --- Group Action Handlers ---
  const handleDeleteGroup = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this group?")) {
      const updatedContacts = allContacts.filter(c => c.id !== id);
      setAllContacts(updatedContacts);
      if (activeContactId === id && updatedContacts.length > 0) {
        setActiveContactId(updatedContacts[0].id);
      }
    }
  };

  const handleEditGroup = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setEditingGroupId(id);
    setIsModalOpen(true);
  };

  // --- File Functionality Logic ---
  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>(mockUploadedFiles as FileItem[]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const newFiles: FileItem[] = Array.from(files).map(file => ({
      name: file.name,
      type: file.type || file.name.split('.').pop() || 'unknown',
      size: `${(file.size / 1024).toFixed(1)} KB`,
      date: new Date().toLocaleDateString(),
      url: URL.createObjectURL(file)
    }));

    setUploadedFiles(prev => [...newFiles, ...prev]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleViewFile = (file: FileItem) => {
    if (file.url) {
      window.open(file.url, '_blank');
    } else {
      alert(`Opening preview for: ${file.name}`);
    }
  };

  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    g1: [
      { id: '1', text: "Good morning team!", sender: "Samson K.", isMe: true, time: "09:00 AM", likeCount: 2, dislikeCount: 0, userSelection: null },
      { id: '2', text: "The Project Alpha documents are ready for review.", sender: "Solomon Abebe", isMe: false, time: "09:05 AM", likeCount: 5, dislikeCount: 1, userSelection: 'like' }
    ]
  });

  const activeContact = allContacts.find(c => c.id === activeContactId);
  const currentMessages = conversations[activeContactId] || [];

  const handleSwitch = () => {
    const currentIsGroup = activeContact?.type === 'group';
    const targetType = currentIsGroup ? 'individual' : 'group';
    const nextContact = allContacts.find(c => c.type === targetType);
    if (nextContact) setActiveContactId(nextContact.id);
  };

  const handleToggleReaction = (messageId: string, type: 'like' | 'dislike') => {
    setConversations(prev => ({
      ...prev,
      [activeContactId]: (prev[activeContactId] || []).map(msg => {
        if (msg.id !== messageId) return msg;
        const isSelectingSame = msg.userSelection === type;
        
        let newLikeCount = msg.likeCount;
        let newDislikeCount = msg.dislikeCount;

        if (type === 'like') {
          newLikeCount = isSelectingSame ? msg.likeCount - 1 : msg.likeCount + 1;
          if (!isSelectingSame && msg.userSelection === 'dislike') newDislikeCount--;
        } else {
          newDislikeCount = isSelectingSame ? msg.dislikeCount - 1 : msg.dislikeCount + 1;
          if (!isSelectingSame && msg.userSelection === 'like') newLikeCount--;
        }

        return {
          ...msg,
          likeCount: Math.max(0, newLikeCount),
          dislikeCount: Math.max(0, newDislikeCount),
          userSelection: isSelectingSame ? null : type
        };
      })
    }));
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
      replyTo: replyingTo ? { text: replyingTo.text, sender: replyingTo.sender || "User" } : undefined
    };
    setConversations(prev => ({ ...prev, [activeContactId]: [...(prev[activeContactId] || []), newMessage] }));
    setMessageInput('');
    setReplyingTo(null);
  };

  const getFileStyle = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return { bg: 'bg-[#FDF2F2]', text: 'text-red-500', iconBg: 'bg-[#F9EAEA]', badgeBg: 'bg-[#FF4D4D]', label: 'PDF' };
    if (t.includes('docx') || t.includes('word')) return { bg: 'bg-[#F0F4F8]', text: 'text-blue-500', iconBg: 'bg-[#E2E8F0]', badgeBg: 'bg-[#1A3673]', label: 'DOCX' };
    if (t.includes('jpg') || t.includes('png') || t.includes('image')) return { bg: 'bg-[#FEF6E7]', text: 'text-orange-500', iconBg: 'bg-[#F9EBD3]', badgeBg: 'bg-[#F6AD55]', label: 'IMG' };
    return { bg: 'bg-gray-50', text: 'text-gray-500', iconBg: 'bg-gray-200', badgeBg: 'bg-gray-600', label: 'FILE' };
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#F9FAFB] overflow-hidden font-sans">
      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" multiple />

      <CreateGroupModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingGroupId(null);
        }} 
        onConfirm={(group) => {
          if (editingGroupId) {
            setAllContacts(allContacts.map(c => 
              c.id === editingGroupId ? { ...c, name: group.name, memberCount: group.members.length } : c
            ));
          } else {
            const id = `g${Date.now()}`;
            setAllContacts([{ id, name: group.name, type: 'group', memberCount: group.members.length }, ...allContacts]);
            setActiveContactId(id);
          }
          setIsModalOpen(false);
          setEditingGroupId(null);
        }} 
      />

      <header className="px-12 py-6 flex items-center gap-6 shrink-0">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#EDF2F7] rounded-xl text-[#1A3673] font-bold text-sm">
          <ChevronLeft size={20} strokeWidth={3} /> Back
        </button>
        <div className="flex items-center gap-4 flex-1 max-w-2xl">
          <input type="text" placeholder="Search Team" className="w-full h-12 bg-white border border-gray-200 rounded-xl px-6 text-sm outline-none" />
          <button className="h-12 px-8 bg-[#1A3673] text-white rounded-xl font-bold text-sm uppercase">Search</button>
        </div>
      </header>

      <main className="px-12 pb-8 flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="flex gap-6 mb-8 shrink-0">
          <StatCard label="Pending Reply" value="3" trend="↑ 2%" icon="clock" />
          <StatCard label="Team Members" value="8" trend="↑ 25%" icon="users" />
          <StatCard label="Open Positions" value="12" trend="↑ 12%" icon="user-plus" />
          <StatCard label="Avg. Response Time" value="2.5h" trend="↓ 8.9%" icon="zap" />
        </div>

        <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
          <aside className="col-span-3 overflow-y-auto pr-2 custom-scrollbar bg-white rounded-[35px] p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-bold text-gray-400">Group</span>
              <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-[#1A3673] text-white px-4 py-1.5 rounded-lg text-[12px] font-bold">
                <PlusCircle size={16} /> Create Group
              </button>
            </div>
            
            <div className="space-y-1 mb-8">
              {allContacts.filter(c => c.type === 'group').map(c => (
                <div key={c.id} onClick={() => setActiveContactId(c.id)} className="relative cursor-pointer">
                  <ContactItem name={c.name} isGroup={true} isSelected={c.id === activeContactId} avatar={getAvatar(c.name, true)} memberCount={c.memberCount} />
                  
                  {/* ACTIONS PERMANENTLY VISIBLE */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2 bg-white/60 backdrop-blur-sm pl-2 py-1 rounded-l-lg">
                    <button onClick={(e) => handleEditGroup(e, c.id)} className="p-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 shadow-sm">
                      <Edit2 size={13} />
                    </button>
                    <button onClick={(e) => handleDeleteGroup(e, c.id)} className="p-1.5 bg-red-50 text-red-600 rounded-md hover:bg-red-100 shadow-sm">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-4"><span className="text-2xl font-bold text-gray-400">Direct Message</span></div>
            <div className="space-y-1">
              {allContacts.filter(c => c.type === 'individual').map(c => (
                <div key={c.id} onClick={() => setActiveContactId(c.id)} className="cursor-pointer">
                  <ContactItem name={c.name} isGroup={false} isSelected={c.id === activeContactId} avatar={getAvatar(c.name, false)} role={c.role} />
                </div>
              ))}
            </div>
          </aside>

          <section className="col-span-6 bg-white rounded-[45px] border border-gray-100 shadow-xl flex flex-col overflow-hidden">
            <div className="px-10 py-6 flex justify-between items-center border-b shrink-0">
              <div className="flex gap-4 items-center">
                <img src={getAvatar(activeContact?.name || '', activeContact?.type === 'group')} className="w-12 h-12 rounded-full object-cover" alt="" />
                <div>
                  <h2 className="text-xl font-bold text-[#1A3673]">{activeContact?.name}</h2>
                  <p className="text-[11px] text-gray-400 font-medium">
                    {activeContact?.type === 'group' ? `${activeContact.memberCount} Experts` : `${activeContact?.name.toLowerCase().replace(/\s/g, '')}.aii@gov.et`}
                  </p>
                </div>
              </div>
              <button onClick={handleSwitch} className="flex items-center gap-3 bg-[#1A3673] text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-[#152b5c] transition-all">
                <Repeat size={20} className="rotate-90" />
                <span className="text-lg">Switch</span>
              </button>
            </div>

            <div className="flex-1 p-10 overflow-y-auto flex flex-col gap-8 custom-scrollbar">
              {currentMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
                  <div className="relative max-w-[85%]">
                    {msg.replyTo && (
                      <div className={`mb-[-15px] pb-4 pt-2 px-4 rounded-t-2xl bg-gray-100 opacity-80 text-xs border-l-4 border-[#1A3673] ${msg.isMe ? 'mr-4' : 'ml-4'}`}>
                        <p className="font-black text-[#1A3673] uppercase text-[9px] mb-1">{msg.replyTo.sender}</p>
                        <p className="text-gray-600 truncate">{msg.replyTo.text}</p>
                      </div>
                    )}
                    <ChatBubble isMe={msg.isMe} text={msg.text} avatar={getAvatar(msg.sender || '')} />
                  </div>
                  <div className="flex gap-4 mt-4 px-2">
                    <button 
                      onClick={() => handleToggleReaction(msg.id, 'like')} 
                      className={`flex items-center gap-1.5 text-[10px] font-black transition-colors ${msg.userSelection === 'like' ? 'text-blue-600' : 'text-gray-400'}`}
                    >
                      <ThumbsUp size={14} /> 
                      LIKE {msg.likeCount > 0 && <span className="ml-0.5 bg-blue-50 px-1.5 py-0.5 rounded-full text-[9px]">{msg.likeCount}</span>}
                    </button>
                    <button 
                      onClick={() => handleToggleReaction(msg.id, 'dislike')} 
                      className={`flex items-center gap-1.5 text-[10px] font-black transition-colors ${msg.userSelection === 'dislike' ? 'text-red-600' : 'text-gray-400'}`}
                    >
                      <ThumbsDown size={14} /> 
                      DISLIKE {msg.dislikeCount > 0 && <span className="ml-0.5 bg-red-50 px-1.5 py-0.5 rounded-full text-[9px]">{msg.dislikeCount}</span>}
                    </button>
                    <button onClick={() => setReplyingTo(msg)} className="flex items-center gap-1.5 text-[10px] font-black text-gray-400"><Reply size={14} /> REPLY</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 border-t">
              {replyingTo && (
                <div className="mb-4 px-6 py-3 bg-gray-50 border rounded-2xl flex justify-between items-center">
                  <div className="border-l-4 border-[#1A3673] pl-4">
                    <p className="text-[10px] font-black text-[#1A3673]">Replying to {replyingTo.sender}</p>
                    <p className="text-sm text-gray-500 truncate">{replyingTo.text}</p>
                  </div>
                  <button onClick={() => setReplyingTo(null)}><X size={18} /></button>
                </div>
              )}
              <div className="flex gap-4 items-center">
                <button onClick={handleFileClick} className="p-3 text-gray-400"><Paperclip size={24} /></button>
                <input value={messageInput} onChange={e => setMessageInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMessage()} className="flex-1 h-14 bg-gray-50 rounded-2xl px-6 outline-none" placeholder="Type here..." />
                <button onClick={handleSendMessage} className="bg-[#1A3673] text-white px-8 h-14 rounded-2xl font-bold flex items-center gap-2">Send <Send size={18} /></button>
              </div>
            </div>
          </section>

          <aside className="col-span-3 bg-white rounded-[45px] border border-gray-100 p-8 shadow-xl flex flex-col overflow-hidden">
            <h3 className="text-xl font-bold text-[#1A3673] mb-6 shrink-0">Uploaded files ({uploadedFiles.length} Files)</h3>
            <div className="space-y-4 overflow-y-auto no-scrollbar flex-1">
              {uploadedFiles.map((file, i) => {
                const style = getFileStyle(file.type);
                return (
                  <div key={i} className={`flex items-center justify-between p-4 ${style.bg} rounded-2xl border border-transparent hover:shadow-sm transition-all group`}>
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className={`w-14 h-16 ${style.iconBg} rounded-lg relative overflow-hidden flex flex-col items-center justify-center`}>
                          <div className={`absolute top-0 right-0 w-4 h-4 bg-white/40 rounded-bl-lg border-b border-l border-white/20`} />
                          <div className="space-y-1 mt-2">
                            <div className="w-8 h-0.5 bg-[#1A3673]/20 rounded-full" />
                            <div className="w-8 h-0.5 bg-[#1A3673]/20 rounded-full" />
                            <div className="w-8 h-0.5 bg-[#1A3673]/20 rounded-full" />
                            <div className="w-5 h-0.5 bg-[#1A3673]/20 rounded-full" />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 ${style.badgeBg} text-white text-[8px] font-black px-2 py-1 rounded-md shadow-sm border border-white/20`}>.{style.label}</div>
                        </div>
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-base font-bold text-[#1A3673] truncate w-32">{file.name}</p>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">{style.label} File</p>
                      </div>
                    </div>
                    <button onClick={() => handleViewFile(file)} className="p-2.5 text-[#1A3673] hover:bg-white rounded-full transition-colors shadow-sm bg-white/50"><Eye size={22} /></button>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default CommunicationView;