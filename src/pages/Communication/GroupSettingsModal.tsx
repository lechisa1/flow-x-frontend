import React, { useState } from 'react';
import { X, Camera, UserMinus, Save } from 'lucide-react';
import { getAvatar } from './avatarHelper';

interface Props {
  isOpen: boolean;
  group: any;
  onClose: () => void;
  onUpdate: (updatedGroup: any) => void;
}

const GroupSettingsModal: React.FC<Props> = ({ isOpen, group, onClose, onUpdate }) => {
  const [name, setName] = useState(group.name);
  const [memberCount, setMemberCount] = useState<number>(group.memberCount || 5);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#143481]/20 backdrop-blur-sm p-4 font-nunitosans">
      <div className="bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-[#F9FBFF]">
          <div>
            <h2 className="text-[#143481] text-2xl font-bold">Group Settings</h2>
            <p className="text-gray-400 text-sm font-semibold">Manage your team workspace</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group cursor-pointer">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#EEF2FF]">
                <img src={getAvatar(name, true)} className="w-full h-full object-cover" alt="Group" />
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="text-white" size={24} />
              </div>
            </div>
            <button className="text-[#143481] text-sm font-bold hover:underline">Change Group Photo</button>
          </div>

          <div className="space-y-2">
            <label className="text-gray-400 text-xs font-bold capitalize tracking-widest px-1">Group Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-14 bg-[#F3F6FB] rounded-2xl px-6 text-[#143481] font-semibold outline-none border-2 border-transparent focus:border-[#143481]/10 transition-all"
            />
          </div>

          <div className="space-y-4">
            <label className="text-gray-400 text-xs font-bold capitalize tracking-widest px-1">Members ({memberCount})</label>
            <div className="max-h-[180px] overflow-y-auto space-y-3 custom-scrollbar pr-2">
              {[...Array(memberCount)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-[#F9FBFF] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                    <span className="text-sm font-bold text-[#143481]">Team Member {i + 1}</span>
                  </div>
                  <button 
                    onClick={() => setMemberCount((prev: number) => prev - 1)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <UserMinus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-8 bg-[#F9FBFF] border-t border-gray-100 flex gap-4">
          <button onClick={onClose} className="flex-1 h-14 rounded-2xl bg-white border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button 
            onClick={() => onUpdate({ ...group, name, memberCount })}
            className="flex-1 h-14 rounded-2xl bg-[#143481] text-white font-bold shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            <Save size={18} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupSettingsModal;