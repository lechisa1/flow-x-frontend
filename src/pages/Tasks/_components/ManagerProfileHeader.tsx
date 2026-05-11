import React from 'react';

interface Expert {
  id: string;
  name: string;
  avatar: string;
}

interface ManagerProfileHeaderProps {
  selectedExpert: Expert | null;
}

const avatarColors: Record<string, string> = {
  '1': 'bg-gradient-to-br from-amber-400 to-orange-500',
  '2': 'bg-gradient-to-br from-teal-400 to-cyan-600',
  '3': 'bg-gradient-to-br from-purple-500 to-indigo-600',
};

export default function ManagerProfileHeader({ selectedExpert }: ManagerProfileHeaderProps) {
  if (!selectedExpert) return null;

  return (
    <div className="flex items-center gap-4 mb-1">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-base shadow-md ${avatarColors[selectedExpert.id]}`}
      >
        {selectedExpert.avatar}
      </div>
      <h2 className="text-2xl font-extrabold text-[#143481]">{selectedExpert.name}</h2>
    </div>
  );
}
