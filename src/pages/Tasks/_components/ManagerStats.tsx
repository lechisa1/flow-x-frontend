import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
  iconBg: string;
  noTrend?: boolean;
}

function StatCard({ label, value, trend, trendUp, icon, iconBg, noTrend }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-blue-900/30 drop-shadow-md px-5 py-4 flex items-center justify-between gap-3">
      <div>
        <div className="text-sm font-semibold text-gray-400 tracking-wide mb-1">{label}</div>
        <div className="text-2xl font-extrabold text-[#143481] leading-none mb-1">{value}</div>
        {!noTrend && (
          <div className={`flex items-center gap-0.5 text-md font-semibold ${trendUp ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
            <span>{trendUp ? '↑' : '↓'}</span>
            <span>{trend}</span>
          </div>
        )}
        {noTrend && (
          <div className="flex items-center gap-0.5 text-md font-semibold text-[#EF4444]">
            <span>↓</span>
          </div>
        )}
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-none ${iconBg}`}>
        {icon}
      </div>
    </div>
  );
}

interface ManagerStatsProps {
  totalTasksCount: number;
  pendingCount: number;
  completedCount: number;
  overdueCount: number;
}

export default function ManagerStats({
  totalTasksCount,
  pendingCount,
  completedCount,
  overdueCount,
}: ManagerStatsProps) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <StatCard
        label="Total Tasks"
        value={totalTasksCount.toString().padStart(2, '0')}
        trend="+2%"
        trendUp
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="white" strokeWidth="2"/>
            <path d="M7 9h10M7 13h7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        }
        iconBg="bg-[#143481]"
      />
      <StatCard
        label="Pending"
        value={pendingCount.toString().padStart(2, '0')}
        trend="-6%"
        trendUp={false}
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 8v4l3 3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
          </svg>
        }
        iconBg="bg-[#F97316]"
      />
      <StatCard
        label="Completed"
        value={completedCount.toString().padStart(2, '0')}
        trend="+3.2%"
        trendUp
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
            <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        }
        iconBg="bg-[#22C55E]"
      />
      <StatCard
        label="Overdue"
        value={overdueCount.toString().padStart(2, '0')}
        trend=""
        trendUp={false}
        noTrend
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        }
        iconBg="bg-[#143481]"
      />
    </div>
  );
}
