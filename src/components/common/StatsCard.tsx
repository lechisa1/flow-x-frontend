import React from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: any;
  trend: string;
  color?: string; // Used to determine if the icon bg should be red or blue
}

export default function StatsCard({ title, value, icon: Icon, trend, color }: StatsCardProps) {
  const isRed = color === 'red' || title.toLowerCase().includes('pending');
  const isNegative = trend.includes('↓');

  return (
    <div className="bg-white p-5 rounded-[20px] border border-gray-100 shadow-sm flex items-start justify-between min-h-[110px] w-full">
      <div className="flex flex-col justify-between h-full min-w-0">
        <div>
          <p className="text-sm font-bold text-gray-400 mb-1 truncate">{title}</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-black text-gray-900 leading-none">{value}</p>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
              isNegative ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'
            }`}>
              {trend}
            </span>
          </div>
        </div>
        
        <p className="text-[10px] font-bold text-gray-400 capitalize tracking-tight mt-4">
          {isRed ? 'Requires immediate Reply' : 'Require your action'}
        </p>
      </div>

      <div className={`p-3 rounded-xl shrink-0 shadow-lg ${
        isRed ? 'bg-[#FF4053]' : 'bg-[#143481]'
      } text-white`}>
        <Icon size={20} strokeWidth={2.5} />
      </div>
    </div>
  );
}