import React from 'react';
import { Paperclip, Send, Eye, Plus } from 'lucide-react';

interface ContactCardProps { name: string; sub: string; active?: boolean; online?: boolean; }
interface ChatBubbleProps { text: string; isUser: boolean; }
interface FileCardProps { name: string; ext: string; color: string; }

const ContactCard: React.FC<ContactCardProps> = ({ name, sub, active, online }) => (
  <div className={`flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all ${active ? 'bg-[#F0F2FF] border border-blue-100' : 'hover:bg-gray-50'}`}>
    <div className="relative shrink-0">
      <div className="w-11 h-11 bg-gray-200 rounded-full overflow-hidden">
        <img src={`https://i.pravatar.cc/44?u=${name}`} alt="" />
      </div>
      {online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
    </div>
    <div className="min-w-0">
      <h5 className="font-bold text-sm truncate text-[#2C3E50]">{name}</h5>
      <p className="text-[11px] text-gray-400 font-medium">{sub}</p>
    </div>
  </div>
);

const ChatBubble: React.FC<ChatBubbleProps> = ({ text, isUser }) => (
  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[75%] p-4 rounded-2xl text-sm shadow-sm ${
        isUser ? 'bg-[#1A237E] text-white rounded-br-none' : 'bg-white border border-gray-100 text-gray-700 rounded-bl-none'
    }`}>
      {text}
    </div>
  </div>
);

const FileCard: React.FC<FileCardProps> = ({ name, ext, color }) => (
  <div className="flex items-center gap-3 p-3 bg-[#F8F9FD] rounded-xl border border-gray-100 group hover:border-blue-200">
    <div className={`${color} text-white text-[9px] font-black p-2 rounded-lg w-11 h-11 flex items-center justify-center shrink-0`}>
      {ext}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-xs font-bold truncate text-[#2C3E50]">{name}</p>
      <p className="text-[10px] text-gray-400">2.4 MB</p>
    </div>
    <Eye className="text-gray-300 group-hover:text-blue-600 cursor-pointer" />
  </div>
);

const ChatInterface: React.FC = () => {
  return (
    <div className="flex h-full gap-5 overflow-hidden">
      <aside className="w-80 bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 flex flex-col shrink-0">
        <div className="flex justify-between items-center mb-6 px-2">
          <h3 className="font-bold text-xl text-[#1A237E]">Group</h3>
          <button className="bg-[#1A237E]/10 text-[#1A237E] p-2 rounded-xl">
            <Plus />
          </button>
        </div>
        <div className="space-y-3 mb-8 overflow-y-auto">
           <ContactCard name="Project Alpha Team" sub="15 Experts" active />
        </div>
      </aside>

      <section className="flex-1 bg-white rounded-[2.5rem] shadow-sm flex flex-col border border-gray-100 overflow-hidden">
        <div className="flex-1 p-8 overflow-y-auto bg-[#FDFDFF] space-y-6">
           <ChatBubble text="Good morning! Architecture is ready." isUser={false} />
        </div>
        <footer className="p-6 bg-white border-t">
          <div className="flex items-center gap-4 bg-[#F8F9FD] rounded-2xl px-5 py-3 border border-gray-100">
            <Paperclip className="text-gray-400 text-xl cursor-pointer" />
            <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Type message..." />
            <button className="bg-[#1A237E] text-white p-3 rounded-xl shadow-lg">
              <Send />
            </button>
          </div>
        </footer>
      </section>

      <aside className="w-72 bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 shrink-0">
        <h3 className="font-bold text-[#2C3E50] mb-6">Uploaded files (6)</h3>
        <FileCard name="Concept_Note" ext="DOCX" color="bg-blue-500" />
      </aside>
    </div>
  );
};

export default ChatInterface;