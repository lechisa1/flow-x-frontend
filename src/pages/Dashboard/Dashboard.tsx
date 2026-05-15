import React from 'react';
import { ServiceSection } from './ServiceSection';
import { StatSection } from './StatSection';
import { ChartSection } from './ChartSection';
import { TaskTable } from './TaskTable';
import { NoticeSection } from './NoticeSection';
const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 bg-[#F8FAFC] min-h-screen p-6 font-text">
      {/* HEADER */}
      <header className="mb-6">
        <h1 className="text-[28px] font-bold text-[#143481]">Dashboard</h1>
        <p className="text-slate-400 text-sm font-medium -mt-1">Welcome back to EAII Connect</p>
      </header>

      {/* TOP ROW: SERVICES, STATS, & CHART */}
      <div className="grid grid-cols-12 gap-6">
        <ServiceSection />
        
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <StatSection />
          <ChartSection />
        </div>
      </div>

      {/* BOTTOM ROW: TASKS & NOTICES */}
      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8">
          <TaskTable />
        </div>
        
        <div className="col-span-12 lg:col-span-4">
          <NoticeSection />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;