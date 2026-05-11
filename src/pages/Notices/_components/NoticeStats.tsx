import React from 'react';
import { Bell } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
  iconBg: string;
}

function StatCard({ label, value, trend, trendUp, icon, iconBg }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-blue-900/30 drop-shadow-md px-5 py-4 flex items-center justify-between gap-3">
      <div>
        <div className="text-sm font-semibold text-gray-400 tracking-wide mb-1">{label}</div>
        <div className="text-2xl font-extrabold text-[#143481] leading-none mb-1">{value}</div>
        <div className={`flex items-center gap-0.5 text-md font-semibold ${trendUp ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
          <span>{trendUp ? '↑' : '↓'}</span>
          <span>{trend}</span>
        </div>
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-none ${iconBg}`}>
        {icon}
      </div>
    </div>
  );
}

export default function NoticeStats() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <StatCard
        label="Total Notices"
        value="09"
        trend="+12%"
        trendUp
        icon={<Bell size={22} className="text-white" />}
        iconBg="bg-[#143481]"
      />
      <StatCard
        label="Active Announcements"
        value="05"
        trend="+8%"
        trendUp
        icon={<Bell size={22} className="text-white" />}
        iconBg="bg-[#22C55E]"
      />
      <StatCard
        label="Unread Notices"
        value="02"
        trend="-25%"
        trendUp={false}
        icon={<Bell size={22} className="text-white" />}
        iconBg="bg-[#F97316]"
      />
      <StatCard
        label="High Priority"
        value="03"
        trend="-10%"
        trendUp={false}
        icon={<Bell size={22} className="text-white" />}
        iconBg="bg-[#EF4444]"
      />
    </div>
  );
}
