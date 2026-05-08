import React from 'react';

interface UnreadBadgeProps {
  count: number;
  // Allows for "99+" style formatting for high counts
  max?: number; 
}

const UnreadBadge: React.FC<UnreadBadgeProps> = ({ count, max = 99 }) => {
  if (count <= 0) return null;

  const displayCount = count > max ? `${max}+` : count;

  return (
    <div className="flex items-center justify-center min-w-[20px] h-[20px] px-1.5 bg-[#143481] rounded-full shadow-sm">
      <span className="text-[10px] font-bold text-white leading-none">
        {displayCount}
      </span>
    </div>
  );
};

export default UnreadBadge;