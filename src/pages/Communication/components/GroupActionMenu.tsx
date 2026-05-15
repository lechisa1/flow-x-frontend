import React, { useState, useRef, useEffect } from 'react';
import { Contact } from '../../../types/chattypes';
import { Settings, Edit3, MoreVertical } from 'lucide-react';

interface GroupActionMenuProps {
  group: Contact;
  onEdit: (group: Contact) => void;
  onManageMembers: (group: Contact) => void; // Added distinct callback
}

export const GroupActionMenu: React.FC<GroupActionMenuProps> = ({ 
  group, 
  onEdit, 
  onManageMembers 
}) => {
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

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={`p-1 rounded-full transition-all flex items-center justify-center w-8 h-8 ${
          isOpen 
            ? 'bg-slate-100 opacity-100' 
            : 'hover:bg-white opacity-40 group-hover:opacity-100'
        }`}
      >
        <MoreVertical size={20} className="text-slate-600" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-[100] animate-in fade-in zoom-in duration-150 origin-top-right">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onEdit(group);
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-3 text-[11px] font-black text-[#1E3A8A] hover:bg-slate-50 transition-colors flex items-center gap-3 capitalize tracking-widest"
          >
            <Edit3 size={16} className="text-[#143481]" /> 
            Edit Group Details
          </button>

          <div className="h-[1px] bg-slate-50 mx-2 my-1" />

          <button 
            onClick={(e) => {
              e.stopPropagation();
              onManageMembers(group);
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-3 text-[11px] font-black text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-3 capitalize tracking-widest"
          >
            <Settings size={16} className="text-slate-400" /> 
            Manage Members
          </button>
        </div>
      )}
    </div>
  );
};