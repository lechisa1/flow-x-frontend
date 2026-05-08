import React, { useState, useEffect, useMemo } from 'react';
import { X, Search, UserPlus, ChevronDown } from 'lucide-react';
import { mockContacts } from './mockData';
import { getAvatar } from './avatarHelper';

// Extending mock data locally to include departments for the filter
const mockDepartments = ['Engineering', 'Design', 'Marketing', 'Management', 'HR'];

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (groupData: { name: string; description: string; members: string[] }) => void;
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
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [isDeptOpen, setIsDeptOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setGroupName(initialData.name || '');
        setDescription(initialData.description || '');
        setSelectedMemberIds(initialData.members || []);
      } else {
        setGroupName('');
        setDescription('');
        setSelectedMemberIds([]);
        setSelectedDept('All');
      }
    }
  }, [isOpen, initialData]);

  // Filter Logic: Combines Search and Department
  const filteredMembers = useMemo(() => {
    return mockContacts.filter(c => {
      if (c.type !== 'individual') return false;
      
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
      // Mocking department check: if no dept exists on mock, we treat them as 'General'
      const dept = (c as any).department || 'Engineering'; 
      const matchesDept = selectedDept === 'All' || dept === selectedDept;
      
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, selectedDept]);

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[500px] rounded-[30px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-[#1A3673] px-8 py-5 flex justify-between items-center">
          <h2 className="text-white text-xl font-semibold">
            {initialData ? 'Edit Chat Group' : 'Create Chat Group'}
          </h2>
          <button onClick={onClose} className="text-white hover:opacity-70 transition-opacity">
            <X size={24} className="border-2 border-white rounded-full p-0.5" />
          </button>
        </div>

        <div className="p-8 space-y-6">
          {/* Group Name */}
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

          {/* Member Selection Header */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-gray-600 font-bold">Select members</label>
              <div className="flex gap-2">
                {/* Search Bar */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search ..."
                    className="bg-white border border-gray-200 rounded-full py-1.5 pl-4 pr-8 text-[11px] w-32 outline-none focus:border-[#1A3673]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search size={12} className="absolute right-3 top-2.5 text-gray-400" />
                </div>
                
                {/* Department Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setIsDeptOpen(!isDeptOpen)}
                    className="flex items-center gap-2 bg-[#1A3673] text-white px-3 py-1.5 rounded-full text-[11px] font-medium"
                  >
                    {selectedDept === 'All' ? 'Department' : selectedDept}
                    <ChevronDown size={12} className={`transition-transform ${isDeptOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isDeptOpen && (
                    <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-100 shadow-xl rounded-xl py-2 z-10">
                      <button 
                        onClick={() => { setSelectedDept('All'); setIsDeptOpen(false); }}
                        className="w-full text-left px-4 py-2 text-[11px] hover:bg-gray-50 text-gray-700"
                      >
                        All Departments
                      </button>
                      {mockDepartments.map(dept => (
                        <button 
                          key={dept}
                          onClick={() => { setSelectedDept(dept); setIsDeptOpen(false); }}
                          className="w-full text-left px-4 py-2 text-[11px] hover:bg-gray-50 text-gray-700"
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Members List */}
            <div className="border border-gray-100 rounded-2xl h-40 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-white">
              {filteredMembers.length > 0 ? filteredMembers.map(member => (
                <label key={member.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-[#1A3673] focus:ring-[#1A3673]"
                    checked={selectedMemberIds.includes(member.id)}
                    onChange={() => toggleMember(member.id)}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {member.name} <span className="text-gray-400 text-[10px]">({(member as any).role || 'Expert'})</span>
                  </span>
                </label>
              )) : (
                <div className="text-center py-10 text-gray-400 text-xs italic">No members found</div>
              )}
            </div>
          </div>

          {/* Selected Avatars Row */}
          <div className="flex flex-wrap items-center gap-4">
            {selectedMemberIds.map(id => {
              const member = mockContacts.find(m => m.id === id);
              return (
                <div key={id} className="relative w-14 h-14">
                  <img
                    src={getAvatar(member?.name || '')}
                    className="w-full h-full rounded-2xl object-cover shadow-sm border border-gray-50"
                    alt=""
                  />
                  <button
                    onClick={() => toggleMember(id)}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 border-2 border-white shadow-sm hover:bg-red-600"
                  >
                    <X size={8} strokeWidth={4} />
                  </button>
                </div>
              );
            })}
            <div className="w-14 h-14 bg-[#1A3673] rounded-2xl flex flex-col items-center justify-center text-white shadow-md">
              <UserPlus size={20} />
            </div>
            <div className="bg-gray-100 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500">
              {selectedMemberIds.length.toString().padStart(2, '0')} Users
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-600 font-bold mb-2 text-left">Description</label>
            <textarea
              placeholder="Eg. details here"
              className="w-full bg-gray-100 border-none rounded-xl px-5 py-4 text-sm h-24 resize-none outline-none focus:ring-2 focus:ring-[#1A3673]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 pt-4">
            <button 
              onClick={onClose} 
              className="px-10 py-3 bg-[#C0C4CC] text-gray-800 font-bold rounded-xl hover:bg-[#b0b4bc] transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleCreate} 
              className="px-10 py-3 bg-[#1A3673] text-white font-bold rounded-xl shadow-lg hover:bg-[#152a5a] transition-colors"
            >
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupModal;