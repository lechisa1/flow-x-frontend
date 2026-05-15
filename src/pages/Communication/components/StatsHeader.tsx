import React from 'react';
import { MoveUp, MoveDown } from 'lucide-react';
import { STATS_DATA, StatItem } from '../data/statsData';

export const StatsHeader: React.FC = () => {
  return (
    <div className="flex gap-6 w-full font-jost mb-1">
      {STATS_DATA.map((stat: StatItem, i: number) => (
        <div 
          key={`${stat.label}-${i}`} 
          className="flex-1 bg-white p-2 rounded-[12px] shadow-lg border border-slate-100 relative flex flex-col min-h-[20px] transition-all hover:shadow-lg"
        >
          {/* 1. Icon Badge: Absolute positioned to match top-right placement in Figma */}
          <div className={`absolute top-6 right-6 w-12 h-12 ${stat.bg} rounded-[12px] flex items-center justify-center shadow-lg shadow-blue-900/10`}>
            <stat.Icon size={22} className="text-white" strokeWidth={2.5} />
          </div>

          {/* 2. Top Label: Muted and small */}
          <p className="text-[17px] font-text  text-slate-300 mb-2 tracking-tight">
            {stat.label}
          </p>
          
          {/* 3. Main Value and Percentage Badge */}
          <div className="flex items-center gap-3">
            <span className="text-[20px] font-text text-[#000000] leading-none">
              {stat.val}
            </span>
            
            {/* Soft-colored Percentage Badge with proper padding */}
            <div 
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${
                stat.isUp ? 'bg-[#F2F9F3] text-[#4CAF50]' : 'bg-[#FFF5F5] text-[#FF4D4D]'
              }`}
            >
              {stat.isUp ? (
                <MoveUp size={10} strokeWidth={4} />
              ) : (
                <MoveDown size={10} strokeWidth={4} />
              )}
              <span>{stat.change}</span>
            </div>
          </div>

          {/* 4. Footer Context: Pushed to the bottom */}
          <p className="text-[12px] text-slate-300 font-medium mt-auto">
            {stat.footer}
          </p>
        </div>
      ))}
    </div>
  );
};