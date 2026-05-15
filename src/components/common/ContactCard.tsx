import React from 'react';

interface ContactCardProps {
  name: string;
  sub: string;
  active?: boolean;
  online?: boolean;
  onClick?: () => void;
}

const ContactCard: React.FC<ContactCardProps> = ({ name, sub, active, online, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left flex items-center gap-3 p-4 rounded-2xl transition-all ${
      active ? 'bg-[#F0F2FF] border border-blue-100' : 'hover:bg-gray-50'
    }`}
  >
    <div className="relative shrink-0">
      <div className="w-11 h-11 bg-gray-200 rounded-full overflow-hidden">
        <img src={`https://i.pravatar.cc/44?u=${encodeURIComponent(name)}`} alt={name} />
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
      )}
    </div>
    <div className="min-w-0">
      <h5 className="font-text text-sm truncate text-[#2C3E50]">{name}</h5>
      <p className="text-[11px] text-gray-400 font-medium truncate">{sub}</p>
    </div>
  </button>
);

export default ContactCard;
