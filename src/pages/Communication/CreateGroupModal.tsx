import React, { useState, useEffect } from 'react';
import { X, Search, UserPlus } from 'lucide-react';
import { mockContacts } from './mockData';
import { getAvatar } from './avatarHelper';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  // This matches the onConfirm call in CommunicationView
  onConfirm: (groupData: { name: string; description: string; members: string[] }) => void;
  // Added initialData to resolve the TypeScript error
  initialData?: any; 
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  initialData 
}) => {
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);

  // Sync state when initialData changes or modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // We are EDITING
        setGroupName(initialData.name || '');
        setDescription(initialData.description || '');
        // If your contact data stores members, map them here. 
        // Defaulting to empty array if not present.
        setSelectedMemberIds(initialData.members || []);
      } else {
        // We are CREATING NEW
        setGroupName('');
        setDescription('');
        setSelectedMemberIds([]);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const individuals = mockContacts.filter(c => c.type === 'individual');
  const filteredMembers = individuals.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleMember = (id: string) => {
    setSelectedMemberIds(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (!groupName.trim()) return alert("Please enter a group name");
    
    onConfirm({
      name: groupName,
      description,
      members: selectedMemberIds
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[500px] rounded-[30px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-[#1A3673] px-8 py-5 flex justify-between items-center">
          <h2 className="text-white text-xl font-semibold">
            {initialData ? 'Edit Chat Group' : 'Create Chat Group'}
          </h2>
          <button onClick={onClose} className="text-white hover:opacity-70">
            <X size={24} className="border-2 border-white rounded-full p-0.5" />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div>
            <label className="block text-gray-600 font-bold mb-2 text-left">Group Name*</label>
            <input 
              type="text" 
              placeholder="Group Name"
              className="w-full bg-gray-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-[#1A3673] outline-none"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
          </div>

          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="text-gray-600 font-bold">Select Group members</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search..."
                  className="bg-white border border-gray-200 rounded-full py-1.5 pl-4 pr-10 text-xs outline-none focus:border-[#1A3673]"
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search size={14} className="absolute right-3 top-2 text-gray-400" />
              </div>
            </div>
            
            <div className="border border-gray-100 rounded-2xl h-40 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {filteredMembers.map(member => (
                <label key={member.id} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-[#1A3673]"
                    checked={selectedMemberIds.includes(member.id)}
                    onChange={() => toggleMember(member.id)}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {member.name} <span className="text-gray-300 text-xs">({member.role || 'Expert'})</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {selectedMemberIds.map(id => (
              <div key={id} className="relative w-16 h-16">
                <img 
                  src={getAvatar(mockContacts.find(m => m.id === id)?.name || '')} 
                  className="w-full h-full rounded-2xl object-cover shadow-sm" 
                  alt="" 
                />
                <button 
                  onClick={() => toggleMember(id)} 
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 border-2 border-white"
                >
                  <X size={10} strokeWidth={4} />
                </button>
              </div>
            ))}
            <div className="w-16 h-16 bg-[#1A3673] rounded-2xl flex items-center justify-center text-white">
              <UserPlus size={24} />
            </div>
          </div>

          <div>
            <label className="block text-gray-600 font-bold mb-2 text-left">Description</label>
            <textarea 
              placeholder="Eg. details here"
              className="w-full bg-gray-100 border-none rounded-xl px-5 py-4 text-sm h-24 resize-none outline-none focus:ring-2 focus:ring-[#1A3673]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-4 pt-2">
            <button onClick={onClose} className="px-8 py-3 bg-[#C0C4CC] text-gray-700 font-bold rounded-xl">
              Cancel
            </button>
            <button onClick={handleCreate} className="px-8 py-3 bg-[#1A3673] text-white font-bold rounded-xl shadow-lg">
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupModal;