import React, { useState, useRef, useEffect } from 'react';
import { Contact } from '../../../types/chattypes';
import { Settings, Edit3 } from 'lucide-react';

interface GroupActionMenuProps {
  group: Contact;
  onEdit: (group: Contact) => void;
}

export const GroupActionMenu: React.FC<GroupActionMenuProps> = ({ group, onEdit }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(group);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="p-1 hover:bg-white rounded-full transition-all flex flex-col gap-0.5 items-center justify-center w-8 h-8 opacity-40 group-hover:opacity-100"
      >
        <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
        <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
        <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-[50] animate-in fade-in zoom-in duration-150">
          <button 
            onClick={handleAction}
            className="w-full text-left px-4 py-3 text-[11px] font-black text-[#1E3A8A] hover:bg-slate-50 transition-colors flex items-center gap-3 capitalize tracking-wider"
          >
            <Edit3 size={16} /> Edit Group Details
          </button>
          <div className="h-[1px] bg-slate-50 mx-2" />
          <button 
            onClick={handleAction}
            className="w-full text-left px-4 py-3 text-[11px] font-black text-red-500 hover:bg-red-50 transition-colors flex items-center gap-3 capitalize tracking-wider"
          >
            <Settings size={16} /> Manage Members
          </button>
        </div>
      )}
    </div>
  );
};