import React, { useState } from 'react';
import { X, Search, UserPlus, MinusCircle } from 'lucide-react';
import { Contact } from '../../../types/chattypes';
import { USER_DATA, UserRecord } from '../../Users/userData';

interface MemberManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: Contact[];
  onRemove: (id: string) => void;
  onAddMember: (user: UserRecord) => void;
  isAdmin: boolean;
  groupName?: string;
}

export const MemberManagementModal: React.FC<MemberManagementModalProps> = ({ 
  isOpen, onClose, members, onRemove, onAddMember, isAdmin, groupName 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  // Filter global USER_DATA to exclude people already in this group
  const availableToInvite = USER_DATA.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !members.some((m: Contact) => m.id === user.id)
  );

  const handleAddAction = (user: UserRecord) => {
    onAddMember(user);
    setSearchQuery(''); 
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-jost">
      <div className="bg-white w-full max-w-[480px] rounded-[50px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="bg-[#1B388A] p-7 flex justify-between items-center text-white shrink-0">
          <div>
            <h2 className="text-xl font-medium tracking-tight capitalize">{groupName || 'Manage Members'}</h2>
            <p className="text-[11px] text-white/60 font-medium uppercase tracking-wider">
              {members.length} Active Members
            </p>
          </div>
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full transition-colors">
            <X size={24} strokeWidth={2.5} />
          </button>
        </div>

        {/* Search Bar Section */}
        <div className="px-8 py-5 bg-[#F3F4F6] border-b border-gray-100">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search directory to add..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-2xl py-3.5 px-5 pl-12 text-sm outline-none focus:ring-2 focus:ring-[#1B388A]/10 border border-transparent transition-all placeholder:text-gray-300"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
          </div>
        </div>

        {/* Scrollable Member List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {searchQuery ? (
            <>
              <p className="text-[10px] font-text text-gray-400 uppercase tracking-widest px-2">Directory Results</p>
              {availableToInvite.map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded-3xl border border-slate-50">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} className="w-12 h-12 rounded-[18px] object-cover shadow-sm" alt="" />
                    <div>
                      <p className="text-sm font-text text-slate-700 capitalize">{user.name}</p>
                      <p className="text-[10px] text-[#1B388A] font-text uppercase tracking-tighter">{user.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleAddAction(user)}
                    className="bg-[#1B388A] text-white p-2.5 rounded-xl hover:bg-[#152e6d] transition-colors shadow-md"
                    title="Add to group"
                  >
                    <UserPlus size={18} />
                  </button>
                </div>
              ))}
              {availableToInvite.length === 0 && (
                <div className="text-center py-8 text-gray-400 text-sm">No users found in directory</div>
              )}
            </>
          ) : (
            <>
              <p className="text-[10px] font-text text-gray-400 uppercase tracking-widest px-2">Current Members</p>
              {members.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 hover:bg-[#F8F9FB] rounded-3xl transition-all group">
                  <div className="flex items-center gap-3">
                    {member.avatar ? (
                      <img src={member.avatar} className="w-12 h-12 rounded-[18px] object-cover" alt="" />
                    ) : (
                      <div className="w-12 h-12 bg-blue-50 rounded-[18px] flex items-center justify-center font-text text-[#1B388A] text-lg">
                        {member.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-text text-slate-700 capitalize">{member.name}</p>
                      <p className="text-[10px] text-gray-400 font-medium capitalize tracking-tighter">{member.role || 'Expert'}</p>
                    </div>
                  </div>
                  
                  {isAdmin && (
                    <button 
                      onClick={() => onRemove(member.id)} 
                      className="p-2 text-gray-300 hover:text-red-500 hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <MinusCircle size={22} />
                    </button>
                  )}
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 pt-4 bg-white border-t border-gray-50 shrink-0">
          <button 
            onClick={onClose} 
            className="w-full py-4 bg-[#1B388A] rounded-[20px] font-medium text-white text-lg tracking-wide hover:bg-[#152e6d] shadow-lg transition-all active:scale-[0.98]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};