import React from 'react';
import { Search, Bell, MessageSquare, Menu } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const userName = localStorage.getItem('userName') || "Samson K.";

  return (
    <header className="h-20 bg-white flex items-center justify-between px-8 sticky top-0 z-10 border-b border-slate-100">
      <div className="flex items-center gap-6 flex-1">
        <button 
          onClick={toggleSidebar}
          className="text-[#1E3A8A] hover:bg-slate-50 p-2 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div className="relative w-full max-w-xl hidden md:block">
          <input 
            type="text" 
            placeholder="Search ..." 
            className="w-full bg-[#F8FAFC] border border-slate-100 rounded-xl py-2.5 px-4 outline-none text-sm placeholder:text-slate-300"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400">
            <Bell size={22} />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
              4
            </span>
          </button>
          <button className="p-2 text-slate-400">
            <MessageSquare size={22} />
          </button>
        </div>

        <div className="flex items-center gap-3 border-l pl-8 border-slate-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-[#1E3A8A]">{userName}</p>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Admin</p>
          </div>
          <img 
            src={`https://ui-avatars.com/api/?name=${userName}&background=1E3A8A&color=fff`} 
            className="w-10 h-10 rounded-full border border-slate-200" 
            alt="Profile" 
          />
        </div>
      </div>
    </header>
  );
}