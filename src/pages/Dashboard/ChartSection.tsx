import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HelpCircle, Calendar, MoreHorizontal, ChevronDown } from 'lucide-react';

const chartData = [
  { name: 'Jan.', current: 300, previous: 400 },
  { name: 'Febu', current: 520, previous: 420 },
  { name: 'March', current: 480, previous: 450 },
  { name: 'April', current: 600, previous: 430 },
  { name: 'May', current: 800, previous: 410 },
  { name: 'Jun', current: 550, previous: 440 },
  { name: 'July', current: 700, previous: 460 },
];

export const ChartSection: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <h3 className="font-text text-slate-700">Total Users</h3>
            <HelpCircle size={14} className="text-slate-300" />
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-[10px] text-slate-600">
            May 2026 <Calendar size={12} className="text-[#143481]" />
          </div>
        </div>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#143481" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#143481" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#CBD5E1'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#CBD5E1'}} />
              <Tooltip />
              <Area type="monotone" dataKey="current" stroke="#143481" strokeWidth={3} fill="url(#colorUsers)" />
              <Area type="monotone" dataKey="previous" stroke="#E2E8F0" strokeWidth={2} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm text-center">
        <h3 className="font-text text-slate-700 mb-6 text-left">User Distribution</h3>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16" fill="none" stroke="#F1F5F9" strokeWidth="4" />
            <circle cx="18" cy="18" r="16" fill="none" stroke="#143481" strokeWidth="4" strokeDasharray="75 100" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold">1,000</span>
            <span className="text-[8px] text-slate-400">Total Users</span>
          </div>
        </div>
      </div>
    </div>
  );
};