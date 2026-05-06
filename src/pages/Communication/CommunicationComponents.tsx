import React from 'react';
import { Clock, Users, UserPlus, Zap } from 'lucide-react';

export const StatCard: React.FC<{ label: string; value: string; trend: string; actionReq?: boolean; icon: string }> = ({ label, value, trend, actionReq, icon }) => {
  const isRed = icon === 'clock';
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between min-w-[260px]">
      <div className="text-left">
        <p className="text-[13px] text-gray-400 mb-1 font-medium">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-[#1A3673]">{value}</span>
          <span className={`text-[10px] font-bold ${trend.includes('↑') ? 'text-green-500' : 'text-red-500'}`}>{trend}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-2">{actionReq || isRed ? 'Requires immediate Reply' : 'Require your action'}</p>
      </div>
      <div className={`p-3 rounded-xl ${isRed ? 'bg-[#E15546]' : 'bg-[#1A3673]'} text-white shadow-lg shrink-0`}>
        {icon === 'clock' && <Clock size={24} />}
        {icon === 'users' && <Users size={24} />}
        {icon === 'user-plus' && <UserPlus size={24} />}
        {icon === 'zap' && <Zap size={24} />}
      </div>
    </div>
  );
};

export const ChatBubble: React.FC<{ text: string; isMe?: boolean; avatar: string; reaction?: string }> = ({ text, isMe, avatar, reaction }) => (
  <div className={`flex items-start gap-4 ${isMe ? 'flex-row-reverse self-end' : 'flex-row self-start'}`}>
    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 shadow-md">
      <img src={avatar} alt="User" className="w-full h-full object-cover" />
    </div>
    <div className="relative">
      <div className={`p-6 text-[15px] leading-relaxed max-w-[550px] text-left shadow-sm ${
        isMe ? 'bg-[#DDE2E9] text-[#222] rounded-[18px]' 
             : 'bg-white border border-gray-100 text-gray-700 rounded-[18px]'
      }`}>
        {text}
      </div>
      {reaction && (
        <div className="absolute -bottom-3 -right-2 bg-white shadow-md rounded-full px-1 py-1 text-sm border border-gray-50">
          {reaction}
        </div>
      )}
    </div>
  </div>
);

export const ContactItem: React.FC<{ 
  name: string; 
  role?: string; 
  isSelected?: boolean; 
  isGroup?: boolean; 
  avatar?: string;
  memberCount?: number; 
}> = ({ name, role, isSelected, isGroup, avatar, memberCount }) => (
  <div className={`flex items-center gap-3 p-3 mb-2 rounded-xl cursor-pointer transition-all border-l-[6px] ${
    isSelected ? 'bg-[#E9EEF6] border-[#1A3673]' : 'bg-transparent border-transparent'
  }`}>
    <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
      <img src={avatar || '/api/placeholder/48/48'} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="text-left overflow-hidden">
      <h4 className="font-bold text-sm text-[#1A3673] truncate">{name}</h4>
      {isGroup ? (
        /* Logic updated to use the actual memberCount passed from the parent state */
        <p className="text-[10px] text-gray-400 font-bold">{memberCount} Members</p>
      ) : (
        <div className="flex items-center gap-1 mt-1">
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
              role === 'Director' ? 'bg-[#FFEDD6] text-[#FF8A00]' : 'bg-[#E0E7FF] text-[#4338CA]'
          }`}>{role}</span>
          <span className="text-[9px] text-gray-400 whitespace-nowrap">• Research dep.</span>
        </div>
      )}
    </div>
  </div>
);