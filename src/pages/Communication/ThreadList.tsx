import React from 'react';
import { Search, Plus } from 'lucide-react';
import { getAvatar } from './avatarHelper';

interface Thread {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
}

interface ThreadListProps {
  threads: Thread[];
  activeThreadId: string | null;
  onSelectThread: (id: string) => void;
}

export const ThreadList: React.FC<ThreadListProps> = ({ threads, activeThreadId, onSelectThread }) => {
  return (
    <section className="w-[340px] rounded-[28px] bg-white border border-gray-100 shadow-sm flex flex-col overflow-hidden shrink-0 animate-in slide-in-from-left-4 duration-300">
      <div className="p-6 border-b border-gray-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#143481] text-2xl font-bold flex items-center gap-2">
            Messages <span className="bg-blue-50 text-blue-500 text-xs py-1 px-2 rounded-full">{threads.length}</span>
          </h2>
          <button className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-[#143481] transition-colors">
            <Plus size={18} />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
          <input 
            type="text" 
            placeholder="Search threads..." 
            className="w-full h-12 rounded-2xl bg-gray-50 pl-11 text-sm outline-none border border-transparent focus:border-gray-200 transition-all font-semibold" 
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-3">
        {threads.map((m) => (
          <button 
            key={m.id} 
            onClick={() => onSelectThread(m.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-[24px] mb-1 transition-all border ${
              activeThreadId === m.id ? 'bg-[#F0F4FF] border-blue-100' : 'border-transparent hover:bg-gray-50'
            }`}
          >
            <div className="relative">
              <img src={getAvatar(m.name)} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-bold text-[#143481] truncate">{m.name}</p>
                <span className="text-[10px] text-gray-400 font-bold">{m.time}</span>
              </div>
              <p className="text-[11px] text-gray-400 truncate font-semibold leading-tight">{m.lastMessage}</p>
            </div>
            {m.unreadCount ? (
              <span className="bg-[#143481] text-white text-[10px] font-black px-2 py-0.5 rounded-full min-w-[22px] text-center">
                {m.unreadCount}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
};