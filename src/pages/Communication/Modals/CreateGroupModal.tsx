import React, { useState, useMemo, useRef, useEffect, ChangeEvent } from 'react';
import { X, Search, ChevronDown, Camera, UserPlus } from 'lucide-react';
import { Contact } from '../../../types/chattypes';

const DEPARTMENTS = ['Department', 'IT', 'MANAGEMENT', 'FINANCE', 'HR'];

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: Contact[];
  initialData?: { name: string; description: string; members: Contact[]; avatar?: string } | null;
  onCreate?: (groupData: { name: string; description: string; members: Contact[]; avatar?: string }) => void;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ 
  isOpen, 
  onClose, 
  contacts,
  initialData, 
  onCreate 
}) => {
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('Department');
  const [isDeptOpen, setIsDeptOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync initial data when editing
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setGroupName(initialData.name);
        setDescription(initialData.description);
        setSelectedIds(initialData.members.map(m => m.id));
        setPreviewImage(initialData.avatar || null);
      } else {
        setGroupName('');
        setDescription('');
        setSelectedIds([]);
        setSearchTerm('');
        setSelectedDept('Department');
        setPreviewImage(null);
      }
    }
  }, [isOpen, initialData]);

  // Memory cleanup for image previews
  useEffect(() => {
    return () => {
      if (previewImage?.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  // Click outside handler for dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDeptOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const tempUrl = URL.createObjectURL(file);
      setPreviewImage(tempUrl);
    }
  };

  const filteredContacts = useMemo(() => {
    return contacts.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
      const contactDept = (c as any).department?.toUpperCase() || '';
      const matchesDept = selectedDept === 'Department' || contactDept === selectedDept.toUpperCase();
      return matchesSearch && matchesDept && c.type === 'individual';
    });
  }, [contacts, searchTerm, selectedDept]);

  const selectedContacts = useMemo(() => 
    contacts.filter(c => selectedIds.includes(c.id)),
    [contacts, selectedIds]
  );

  const toggleMember = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAction = () => {
    if (onCreate && groupName.trim() && selectedIds.length > 0) {
      onCreate({
        name: groupName.trim(),
        description: description.trim(),
        members: selectedContacts,
        avatar: previewImage || undefined 
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 font-jost">
      <div className="bg-white w-full max-w-[480px] rounded-[35px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#1B388A] p-6 flex justify-between items-center text-white shrink-0">
          <h2 className="text-xl font-medium tracking-tight">
            {initialData ? 'Edit Chat Group' : 'Create Chat Group'}
          </h2>
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          
          {/* Avatar Upload */}
          <div className="flex flex-col items-center justify-center space-y-2">
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className={`w-24 h-24 rounded-[30px] flex items-center justify-center shadow-inner overflow-hidden border-2 ${
                previewImage ? 'border-[#1B388A]' : 'bg-gray-100 border-dashed border-gray-300'
              }`}>
                {previewImage ? (
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <Camera size={32} className="text-gray-400" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white p-2 rounded-xl shadow-md border border-gray-100">
                <Camera size={14} className="text-[#1B388A]" />
              </div>
            </div>
          </div>

          {/* Group Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500 ml-1">Group Name*</label>
            <input 
              type="text" 
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="w-full bg-[#F3F4F6] rounded-xl p-4 outline-none text-gray-700" 
              placeholder="Group Name" 
            />
          </div>

          {/* Member Selection */}
          <div className="bg-[#F3F4F6] rounded-[30px] p-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">Select members</span>
              <div className="flex gap-2 items-center">
                <div className="relative">
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search ..."
                    className="bg-white rounded-full py-1.5 px-3 text-[10px] w-24 outline-none"
                  />
                  <Search size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300" />
                </div>
                
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setIsDeptOpen(!isDeptOpen)}
                    className="bg-[#1B388A] text-white rounded-full px-3 py-1.5 text-[10px] flex items-center gap-1 min-w-[90px] justify-between"
                  >
                    {selectedDept} <ChevronDown size={12} />
                  </button>
                  {isDeptOpen && (
                    <div className="absolute top-full right-0 mt-1 bg-white shadow-xl rounded-xl border border-gray-100 z-50 py-1 min-w-[120px]">
                      {DEPARTMENTS.map(dept => (
                        <button
                          key={dept}
                          className="w-full text-left px-4 py-2 text-[11px] hover:bg-slate-50 text-gray-600"
                          onClick={() => { setSelectedDept(dept); setIsDeptOpen(false); }}
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[20px] border border-gray-100 max-h-40 overflow-y-auto p-3 space-y-2 custom-scrollbar">
              {filteredContacts.map(contact => (
                <div key={contact.id} onClick={() => toggleMember(contact.id)} className="flex items-center gap-2 cursor-pointer p-1">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                    selectedIds.includes(contact.id) ? 'bg-gray-800 border-gray-800' : 'border-gray-400'
                  }`}>
                    {selectedIds.includes(contact.id) && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
                  </div>
                  <p className="text-sm text-gray-600 font-medium">{contact.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Member Avatars */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {selectedContacts.slice(0, 4).map(contact => (
                  <div key={contact.id} className="relative group">
                    {contact.avatar ? (
                      <img src={contact.avatar} className="w-14 h-14 rounded-[20px] border-2 border-white object-cover shadow-sm" alt="" />
                    ) : (
                      <div className="w-14 h-14 rounded-[20px] bg-[#143481] border-2 border-white flex items-center justify-center text-white font-bold text-lg">
                        {contact.name.charAt(0)}
                      </div>
                    )}
                    <button 
                      onClick={() => toggleMember(contact.id)}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 border border-white"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
                <div className="w-14 h-14 rounded-[20px] bg-[#1B388A] border-2 border-white flex items-center justify-center text-white shadow-sm cursor-pointer">
                  <UserPlus size={20} />
                </div>
              </div>
            </div>
            <div className="bg-gray-100 self-start px-3 py-1 rounded-lg inline-block">
               <span className="text-xs text-gray-500 font-black uppercase tracking-widest">
                 {selectedIds.length.toString().padStart(2, '0')} Users
               </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500 ml-1">Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#F3F4F6] rounded-xl p-4 outline-none text-gray-700 min-h-[80px] resize-none" 
              placeholder="Eg. details here"
            />
          </div>
        </div>

        <div className="p-6 flex justify-center gap-4 bg-white border-t border-gray-50">
          <button onClick={onClose} className="px-8 py-3 rounded-xl font-bold bg-[#BFC1C5] text-gray-800 hover:bg-[#B1B3B8] min-w-[120px] transition-colors">Cancel</button>
          <button 
            onClick={handleAction} 
            disabled={!groupName.trim() || selectedIds.length === 0}
            className="px-8 py-3 rounded-xl font-bold bg-[#1B388A] text-white shadow-lg disabled:opacity-50 min-w-[120px] transition-all active:scale-95"
          >
            {initialData ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
};