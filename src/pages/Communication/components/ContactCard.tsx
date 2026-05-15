import React from 'react';
import { Contact } from '../../../types/chattypes';

export interface ContactCardProps {
  contact: Contact;
  isSelected: boolean;
  onClick: () => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ 
  contact, 
  isSelected, 
  onClick 
}) => {
  // Logic for initials fallback
  const initials = contact.name
    ? contact.name
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : '??';

  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 p-3 rounded-[24px] cursor-pointer transition-all duration-200 border-2 font-jost ${
        isSelected 
          ? 'bg-[#E7EBF4] border-[#1B388A]/10 shadow-sm' 
          : 'bg-[#F8F9FB] border-transparent hover:border-slate-100 hover:bg-white'
      }`}
    >
      {/* Avatar Section: Squircle style consistent with Flow X UI */}
      <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center overflow-hidden shrink-0 shadow-sm transition-colors ${
        isSelected ? 'bg-[#1B388A] text-white' : 'bg-white text-slate-400 border border-slate-100'
      }`}>
        {contact.avatar ? (
          <img 
            src={contact.avatar} 
            alt={contact.name} 
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="font-text text-lg">{initials}</span>
        )}
      </div>

      {/* Info Section */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <p className={`font-text text-[15px] truncate capitalize ${
            isSelected ? 'text-[#1B388A]' : 'text-slate-700'
          }`}>
            {contact.name}
          </p>
        </div>
        
        <div className="flex items-center gap-2 mt-0.5">
          {/* Badge style for Role/Member Count */}
          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider ${
            isSelected ? 'bg-white/60 text-[#1B388A]' : 'bg-[#EEF2FF] text-[#1B388A]'
          }`}>
            {contact.type === 'group' 
              ? `${String(contact.memberCount || 0).padStart(2, '0')} Members` 
              : (contact.role || 'Expert')}
          </span>
        </div>
      </div>

      {/* Selection Indicator (Optional) */}
      {isSelected && (
        <div className="w-1.5 h-1.5 rounded-full bg-[#1B388A] mr-1 shadow-glow" />
      )}
    </div>
  );
};