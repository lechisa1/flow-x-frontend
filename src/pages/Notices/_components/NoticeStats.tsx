import React from 'react';
import { Clock, BookOpen, Calendar, ArrowUp, ArrowDown } from 'lucide-react';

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
    <div className="bg-white rounded-xl p-5 flex items-start justify-between shadow-md border relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex flex-col gap-3">
        <span className="text-base font-semibold text-gray-500">{label}</span>
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold text-gray-900">{value}</span>
          <div
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}
          >
            {trendUp ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {trend}
          </div>
        </div>
      </div>
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform ${iconBg}`}
      >
        {icon}
      </div>
    </div>
  );
}

export default function NoticeStats() {
  return (
    <div className="grid grid-cols-3 gap-5 ">
      <StatCard
        label="My Notices"
        value="3"
        trend="2 %"
        trendUp
        icon={<Clock size={24} className="text-white" />}
        iconBg="bg-[#FF4D4D]"
      />
      <StatCard
        label="Active Notices"
        value="8"
        trend="3.2 %"
        trendUp
        icon={<BookOpen size={24} className="text-white" />}
        iconBg="bg-[#1C3B8B]"
      />
      <StatCard
        label="Total Views"
        value="12"
        trend="6 %"
        trendUp={false}
        icon={<Calendar size={24} className="text-white" />}
        iconBg="bg-[#1C3B8B]"
      />
    </div>
  );
}

