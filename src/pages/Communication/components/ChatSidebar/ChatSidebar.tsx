import React, { useState, useMemo } from 'react';
import { Contact } from '../../../../types/chattypes';
import { GroupActionMenu } from '../GroupActionMenu';
import { Plus, Search, X } from 'lucide-react';
import { USER_DATA } from '../../../Users/userData';

interface ChatSidebarProps {
  contacts: Contact[];
  activeId: string;
  onSelect: (id: string) => void;
  onAddGroup: () => void;
  onEditGroup: (group: Contact) => void;
  onManageMembers: (group: Contact) => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ 
  contacts, activeId, onSelect, onAddGroup, onEditGroup, onManageMembers
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Filter logic
  const filteredContacts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return contacts;
    
    return contacts.filter(c => {
      const userDetail = USER_DATA.find(u => u.id === c.id);
      return (
        c.name.toLowerCase().includes(query) ||
        userDetail?.role?.toLowerCase().includes(query)
      );
    });
  }, [contacts, searchQuery]);

  // 2. Split into categories (This fixes the "Cannot find name groups" error)
  const groups = useMemo(() => 
    filteredContacts.filter(c => c.type === 'group'), 
    [filteredContacts]
  );
  
  const directMessages = useMemo(() => 
    filteredContacts.filter(c => c.type !== 'group'), 
    [filteredContacts]
  );

  return (
    <div className="w-full h-full flex flex-col font-jost bg-white border-r border-slate-100 overflow-hidden rounded-[10px] shadow-sm">
      <div className="p-5 pb-2">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#143481]" size={18} />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F8F9FB] border border-slate-100 rounded-[12px] py-2.5 pl-10 pr-10 text-[14px] outline-none"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-8 custom-scrollbar">
        <section>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-[18px] font-bold text-[#CBD5E1] capitalize">Groups</h3>
            <button onClick={onAddGroup} className="bg-[#143481] text-white p-1.5 rounded-[8px] hover:bg-[#0d2766]">
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>

          <div className="space-y-2">
            {groups.length > 0 ? (
              groups.map((group: Contact) => (
                <div
                  key={group.id}
                  onClick={() => onSelect(group.id)}
                  className={`flex items-center gap-1 p-1 rounded-[12px] cursor-pointer border ${
                    activeId === group.id ? 'bg-[#E7EBF4] border-[#143481]/10' : 'bg-transparent border-transparent'
                  }`}
                >
                  <div className="w-11 h-11 shadow-sm rounded-[10px] bg-slate-100 flex items-center justify-center overflow-hidden shrink-0">
                    {group.avatar ? <img src={group.avatar} className="w-full h-full object-cover" alt="" /> : <div className="bg-[#143481] text-white w-full h-full flex items-center justify-center font-bold">{group.name.charAt(0)}</div>}
                  </div>
                  <div className="min-w-0 flex-1 px-2">
                    <p className={`text-[14px] font-bold truncate ${activeId === group.id ? 'text-[#143481]' : 'text-slate-700'}`}>{group.name}</p>
                    <p className="text-[11px] text-slate-400">{group.members?.length || 0} Members</p>
                  </div>
                  <div className={`shrink-0 ${activeId === group.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} onClick={(e) => e.stopPropagation()}>
                     <GroupActionMenu 
                        group={group} 
                        onEdit={() => onEditGroup(group)} 
                        onManageMembers={() => onManageMembers(group)} 
                      />
                  </div>
                </div>
              ))
            ) : null}
          </div>
        </section>

        <section>
          <h3 className="text-[18px] font-bold text-[#CBD5E1] mb-4 px-1 capitalize">Direct Messages</h3>
          <div className="space-y-1">
            {directMessages.map((dm: Contact) => {
              const userDetail = USER_DATA.find(u => u.id === dm.id);
              return (
                <div key={dm.id} onClick={() => onSelect(dm.id)} className={`flex items-center gap-1 p-1 rounded-[12px] border ${activeId === dm.id ? 'bg-[#E7EBF4] border-[#143481]/10' : 'bg-transparent border-transparent'}`}>
                  <div className="relative w-11 h-11 rounded-[10px] overflow-hidden shrink-0">
                    <img src={userDetail?.avatar || dm.avatar || '/icons/profile_icon.svg'} className="w-full h-full object-cover" alt="" />
                    {userDetail?.status === 'Active' && <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>}
                  </div>
                  <div className="min-w-0 flex-1 px-2">
                    <p className={`text-[14px] font-bold truncate ${activeId === dm.id ? 'text-[#143481]' : 'text-slate-700'}`}>{dm.name}</p>
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 capitalize">{userDetail?.role || 'Member'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};