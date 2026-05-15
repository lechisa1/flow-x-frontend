import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  icon: 'clock' | 'users' | 'user-plus' | 'zap' | 'file-text';
  trend?: string;
  actionReq?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, trend, actionReq }) => {
  // Mapping logic to your local /public/icons folder
  const getIconPath = (iconType: string) => {
    switch (iconType) {
      case 'clock':
        return '/icons/sort_icon .svg';
      case 'users':
        return '/icons/profile_icon.svg';
      case 'file-text':
        return '/icons/wordicon.svg';
      case 'user-plus':
      case 'zap':
      default:
        return '/icons/flowx_logo.svg'; // Fallback to logo or specific action icon
    }
  };

  return (
    <div className="bg-white p-5 rounded-[32px] border border-slate-50 shadow-sm flex items-center justify-between group hover:shadow-md transition-all font-text">
      <div className="flex items-center gap-4">
        {/* Icon Container with conditional coloring for Action Required */}
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
          actionReq ? 'bg-red-50' : 'bg-blue-50'
        }`}>
          <img 
            src={getIconPath(icon)} 
            className={`w-6 h-6 object-contain ${actionReq ? 'opacity-90' : 'opacity-70'}`} 
            alt={icon} 
          />
        </div>
        
        <div>
          <p className="text-slate-400 text-[10px] font-text capitalize tracking-widest leading-tight mb-0.5">
            {label}
          </p>
          <h4 className="text-[#1E3A8A] text-2xl font-text leading-none">
            {value}
          </h4>
        </div>
      </div>

      {/* Trend Badge */}
      {trend && (
        <div className={`text-[10px] font-text px-2 py-1 rounded-lg self-start mt-1 ${
          trend.includes('↑') 
            ? 'bg-green-50 text-green-600' 
            : 'bg-red-50 text-red-600'
        }`}>
          {trend}
        </div>
      )}
    </div>
  );
};