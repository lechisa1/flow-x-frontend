import React, { useState, useMemo } from 'react';
import { Contact } from '../../../../types/chattypes';
import { GroupActionMenu } from '../GroupActionMenu';
import { Plus, Search, X } from 'lucide-react'; // Added Search and X icons
import { USER_DATA, UserRecord } from '../../../Users/userData';

interface ChatSidebarProps {
  contacts: Contact[];
  activeId: string;
  onSelect: (id: string) => void;
  onAddGroup: () => void;
  onEditGroup: (group: Contact) => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ 
  contacts, activeId, onSelect, onAddGroup, onEditGroup
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // 1. First, filter by search query
  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts;
    const query = searchQuery.toLowerCase();
    return contacts.filter(c => 
      c.name.toLowerCase().includes(query) ||
      (c as any).role?.toLowerCase().includes(query)
    );
  }, [contacts, searchQuery]);

  // 2. Then, split into groups and DMs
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
      
      {/* Search Header Section */}
      <div className="p-5 pb-2">
        <div className="relative group">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#143481] transition-colors" 
            size={18} 
          />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F8F9FB] border border-slate-100 rounded-[12px] py-2.5 pl-10 pr-10 text-[14px] outline-none focus:border-[#143481]/30 focus:bg-white transition-all font-medium"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-10 custom-scrollbar shadow-lg">
        
        {/* Groups Section */}
        <section>
          <div className="flex justify-between items-center mb-4 px-1 font-text">
            <h3 className="text-[20px] font-text text-[#CBD5E1] tracking-tight capitalize">Groups</h3>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddGroup();
              }}
              className="bg-[#143481] text-white p-2 rounded-[10px] hover:bg-[#0d2766] transition-all shadow-md active:scale-95 flex items-center justify-center"
              aria-label="Create new group"
            >
              <Plus size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="space-y-2">
            {groups.length > 0 ? (
              groups.map((group) => (
                <div
                  key={group.id}
                  onClick={() => onSelect(group.id)}
                  className={`flex items-center gap-1 p-1 rounded-[10px] shadow-sm cursor-pointer transition-all group relative border ${
                    activeId === group.id 
                      ? 'bg-[#E7EBF4] border-[#E7EBF4]' 
                      : 'bg-[#F8F9FB] border-transparent hover:border-slate-200'
                  }`}
                >
                  <div className="w-12 h-12 shadow-md border border-slate-200/50 rounded-[12px] bg-white flex items-center justify-center overflow-hidden shrink-0">
                    {group.avatar ? (
                      <img src={group.avatar} className="w-full h-full object-cover" alt={group.name} />
                    ) : (
                      <div className="bg-[#143481] text-white w-full h-full flex items-center justify-center font-text text-lg">
                        {group.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 px-2">
                    <p className={`text-[15px] font-medium truncate ${activeId === group.id ? 'text-[#143481]' : 'text-slate-700'}`}>
                      {group.name}
                    </p>
                    <p className="text-[12px] text-slate-400 font-medium mt-0.5">
                      {group.members?.length || group.memberCount || 0} Experts
                    </p>
                  </div>

                  <div 
                    className={`shrink-0 transition-opacity duration-200 ${
                      activeId === group.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                     <GroupActionMenu group={group} onEdit={() => onEditGroup(group)} />
                  </div>
                </div>
              ))
            ) : searchQuery && (
              <p className="text-center text-slate-400 text-sm py-2">No groups found</p>
            )}
          </div>
        </section>

        {/* Direct Messages Section */}
        <section>
          <h3 className="text-[20px] font-text text-[#CBD5E1] mb-4 px-1 tracking-tight capitalize">Direct Message</h3>
          <div className="space-y-3">
            {directMessages.length > 0 ? (
              directMessages.map((dm) => {
                const userDetail = USER_DATA.find(u => u.id === dm.id) as UserRecord | undefined;
                const isActive = activeId === dm.id;

                return (
                  <div
                    key={dm.id}
                    onClick={() => onSelect(dm.id)}
                    className={`flex items-center gap-1 p-1 shadow-sm rounded-[10px] cursor-pointer transition-all border ${
                      isActive 
                        ? 'bg-[#E7EBF4] border-[#E7EBF4]' 
                        : 'bg-[#F8F9FB] border-transparent hover:border-slate-200'
                    }`}
                  >
                    <div className="relative w-12 h-12 shadow-md rounded-[12px] bg-white flex items-center justify-center overflow-hidden shrink-0 border border-slate-200/50">
                      <img 
                        src={userDetail?.avatar || dm.avatar || '/icons/profile_icon.svg'} 
                        className="w-full h-full object-cover" 
                        alt={dm.name} 
                      />
                      {userDetail?.status === 'Active' && (
                        <div className="absolute bottom-1 right-1 w-3 h-3 bg-[#4CAF50] border-2 border-white rounded-full" title="Online"></div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 px-2">
                      <p className={`text-[15px] font-medium truncate ${isActive ? 'text-[#143481]' : 'text-slate-700'}`}>
                        {dm.name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded-[4px] bg-[#EEF2FF] text-[#143481] capitalize tracking-wider">
                          {userDetail?.role || 'Expert'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : searchQuery && (
              <p className="text-center text-slate-400 text-sm py-2">No users found</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};