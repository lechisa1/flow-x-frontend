import React from 'react';
import { Clock, Users, UserPlus, Zap } from 'lucide-react';

export const StatCard: React.FC<{
  label: string;
  value: string;
  trend: string;
  actionReq?: boolean;
  icon: string;
}> = ({ label, value, trend, actionReq, icon }) => {
  const isRed = icon === 'clock';
  const isNegative = trend.includes('↓');

  return (
    <div className="w-full bg-white px-5 py-4 rounded-xl border border-gray-100 shadow-sm min-h-[92px] flex items-start justify-between gap-4">
      <div className="text-left min-w-0">
        <p className="text-sm text-[#9CA3AF] mb-1 font-semibold truncate">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-[#111827] leading-none">{value}</span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${isNegative ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
            {trend}
          </span>
        </div>
        <p className="text-[10px] text-gray-400 font-semibold mt-3 uppercase tracking-tight">
          {actionReq ? 'Requires immediate Reply' : 'Require your action'}
        </p>
      </div>
      <div className={`w-11 h-11 rounded-xl ${isRed ? 'bg-[#FF4053]' : 'bg-[#143481]'} text-white shadow-lg shrink-0 flex items-center justify-center`}>
        {icon === 'clock' && <Clock size={20} strokeWidth={2.5} />}
        {icon === 'users' && <Users size={20} strokeWidth={2.5} />}
        {icon === 'user-plus' && <UserPlus size={20} strokeWidth={2.5} />}
        {icon === 'zap' && <Zap size={20} strokeWidth={2.5} />}
      </div>
    </div>
  );
};

export const ChatBubble: React.FC<{ text: string; isMe?: boolean; avatar: string }> = ({ text, isMe, avatar }) => (
  <div className={`flex items-end gap-3 ${isMe ? 'flex-row-reverse self-end' : 'flex-row self-start'}`}>
    {/* Avatar / Profile Indicator */}
    <div className={`w-10 h-10 rounded-full overflow-hidden shrink-0 ${isMe ? 'border-2 border-blue-500 bg-white' : 'bg-gray-100 border border-gray-100'}`}>
      <img src={avatar} alt="User" className="w-full h-full object-cover" />
    </div>
    
    {/* Message Content */}
    <div className={`max-w-[65%] px-6 py-5 text-xs font-medium leading-relaxed shadow-sm ${
      isMe 
        ? 'bg-[#E9EEF7] text-[#1F2937] rounded-[24px] rounded-br-none' 
        : 'bg-[#F1F5F9] text-[#1F2937] rounded-[24px] rounded-tl-none'
    }`}>
      {text}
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
  countLabel?: string;
  subText?: string;
}> = ({ name, role, isSelected, isGroup, avatar, memberCount, countLabel, subText }) => (
  <div className={`flex items-center gap-3 px-3 py-3 rounded-2xl transition-all cursor-pointer font-nunitosans font-semibold size-400px ${
    isSelected ? 'bg-[#F8FAFF] border border-blue-50' : 'bg-white hover:bg-gray-50'
  }`}>
    <div className={`w-11 h-11 rounded-full overflow-hidden shrink-0 shadow-sm relative ${isGroup ? 'bg-[#143481]' : 'bg-gray-100'}`}>
      {avatar ? (
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white font-semibold text-xs">
          {name.substring(0, 2)}
        </div>
      )}
    </div>
    
    <div className="text-left overflow-hidden min-w-0">
      <h4 className={`font-semibold text-sm truncate ${isSelected ? 'text-[#143481]' : 'text-gray-700'}`}>{name}</h4>
      {isGroup ? (
        <p className="text-[10px] text-gray-400 font-semibold capitalize tracking-wider mt-0.5">
          {countLabel ?? `${memberCount ?? 0} Experts`}
        </p>
      ) : (
        <div className="flex items-center gap-2 mt-0.5 min-w-0">
          <span className={`text-[9px] font-black px-2 py-0.5 rounded-md font-semibold font-nunitosans capitalize ${
            role === 'Director' ? 'bg-[#FFF0DE] text-[#F28C28]' : 'bg-[#E2E9FF] text-[#143481] font-semibold'
          }`}>
            {role || 'Expert'}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300 shrink-0" />
          <span className="text-[10px] text-gray-400 font-medium truncate font-semibold">{subText || 'Research dep.'}</span>
        </div>
      )}
    </div>
  </div>
);