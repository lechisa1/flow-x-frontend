import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';

// Mocked User Data for "Assigned By" fields
const userData = {
  director: "Solomon Abebe",
  deputyDirector: "Dr. Abebe Kebede",
  planningDirector: "Samson K.",
  directorGeneral: "Dr. Ashenafi Girma"
};

const chartData = [
  { name: 'Jan.', current: 300, previous: 400 },
  { name: 'Febu', current: 520, previous: 420 },
  { name: 'March', current: 480, previous: 450 },
  { name: 'April', current: 600, previous: 430 },
  { name: 'May', current: 800, previous: 410 },
  { name: 'Jun', current: 550, previous: 440 },
  { name: 'July', current: 700, previous: 460 },
];

export default function Dashboard() {
  const [stats] = useState({
    unread: "06",
    activeTasks: "06",
    totalUsers: 1000
  });

  return (
    <div className="space-y-6 bg-[#F8FAFC] min-h-screen p-8 font-text">
      {/* HEADER */}
      <header className="mb-6">
        <p className="text-slate-400 text-base font-medium -mt-1">Welcome back to EAII FlowX</p>
      </header>

      {/* TOP SECTION */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* SERVICES SECTION */}
        <div className="col-span-12 lg:col-span-3 relative h-[450px]">
          {/* BLUE CARD (Top Part) */}
          <div className="bg-[#143481] rounded-[7px] p-4 text-white h-[260px] relative overflow-hidden shadow-sm">
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-body font-display">Services</h2>
                <button className="bg-white/10 px-3 py-1 rounded-[7px] text-[12px] border border-white/20 flex items-center gap-1">
                  Export <img src="/icons/chevron_down.svg" className="w-3 h-3 invert" alt="" />
                </button>
              </div>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
              <svg viewBox="0 0 357 225" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                <path 
                  d="M-27 126C-27 126 52.5 60 112 105C171.5 150 236 62 284 105C332 148 387 90 387 90" 
                  stroke="white" 
                  strokeWidth="4" 
                  strokeOpacity="0.4"
                />
                <path 
                  d="M-27 135C-27 135 52.5 69 112 114C171.5 159 236 71 284 114C332 157 387 99 387 99" 
                  stroke="white" 
                  strokeWidth="1.5" 
                  strokeOpacity="0.2"
                />
              </svg>
            </div>
          </div>

          {/* THE FLOATING BUTTONS */}
          <div className="absolute left-0 right-0 px-8 bottom-0 z-20">
            <div className="grid grid-cols-2 gap-3">
              <ServiceButton label="Message" iconPath="/icons/message_icon.svg" />
              <ServiceButton label="Task" iconPath="/icons/task_icon.svg" />
              <ServiceButton label="Forum" iconPath="/icons/notification_icon.svg" />
              <ServiceButton label="Resource" iconPath="/icons/resource_icon.svg" />
            </div>
          </div>
        </div>

        {/* STATS & GRAPHS */}
        <div className="col-span-12 lg:col-span-9 space-y-6 font-body">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <StatCard title="Unread Messages" val={stats.unread} trend="From 4 channels" iconPath="/icons/message_icon_blue.svg" isMessage />
            <StatCard title="Active Tasks" val={stats.activeTasks} trend="+23% vs last month" iconPath="/icons/play_icon.svg" trendColor="text-[#10B981]" />
            <StatCard title="Pending Review" val="06" trend="+2% vs last month" iconPath="/icons/clock_icon.svg" trendColor="text-[#10B981]" />
            <StatCard title="Active Notices" val="06" trend="2 urgent" iconPath="/icons/bell_icon.svg" trendColor="text-[#10B981]" />
            <StatCard title="Forum Discussions" val="06" trend="New replies today" iconPath="/icons/message_icon_blue.svg" isMessage />
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 bg-white rounded-[7px] p-6 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <h3 className="font-title text-slate-700">Total Users</h3>
                  <img src="/icons/help_icon.svg" className="w-4 h-4 opacity-30" alt="" />
                </div>
                <div className="flex items-center gap-4 text-[11px] font-bold">
                   <span className="text-slate-300 capitalize tracking-wider">Provisions Month</span>
                   <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-[7px] border border-slate-100 text-slate-600">
                    April 2026 <img src="/icons/calendar_icon.svg" className="w-3 h-3" alt="" />
                  </div>
                   <img src="/icons/more_horizontal.svg" className="w-4 h-4 opacity-30" alt="" />
                </div>
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#143481" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#143481" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#CBD5E1', fontWeight: 600}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#CBD5E1', fontWeight: 600}} />
                    <Tooltip />
                    <Area type="monotone" dataKey="previous" stroke="#E2E8F0" strokeWidth={2} fill="transparent" />
                    <Area type="monotone" dataKey="current" stroke="#143481" strokeWidth={3} fill="url(#colorUsers)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 bg-white rounded-[7px] p-6 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-700">Total Users</h3>
                <div className="bg-slate-50 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 text-slate-500 border border-slate-100">
                  Monthly <img src="/icons/chevron_down.svg" className="w-2 h-2 opacity-40" alt="" />
                </div>
              </div>
              <div className="relative w-36 h-36 mx-auto mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#F1F5F9" strokeWidth="4" />
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#143481" strokeWidth="4" strokeDasharray="75 100" />
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="20 100" strokeDashoffset="-75" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-slate-800">1000</span>
                  <span className="text-[9px] font-bold text-slate-400 capitalize tracking-tighter">Total Users</span>
                </div>
              </div>
              <div className="space-y-3">
                <LegendItem color="bg-[#F59E0B]" label="Managerial Level" val="30 users" />
                <LegendItem color="bg-[#143481]" label="Experts" val="950 users" />
                <LegendItem color="bg-slate-100" label="Other" val="20 user" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: TASKS & NOTICES */}
      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[7px] p-8 border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-700 text-lg">Recent Tasks</h3>
            <div className="flex items-center gap-4 text-[#143481] text-sm font-bold">
              <span className="cursor-pointer">View All Tasks</span>
              <img src="/icons/filter_icon.svg" className="w-5 h-5 opacity-40" alt="" />
            </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-slate-300 font-black capitalize tracking-[0.15em] border-b border-slate-50">
                <th className="pb-4">Task</th>
                <th className="pb-4">Assigned By</th>
                <th className="pb-4">Assigned to</th>
                <th className="pb-4">Due Date</th>
                <th className="pb-4 text-center">Priority</th>
                <th className="pb-4 text-center">Status</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              <TaskRow name="Review AI Model Performance" author={userData.deputyDirector} role="Deputy Director general" dept="Research" date="Apr 8, 2026" prio="Medium" status="In Progress" />
              <TaskRow name="Update Documentation" author={userData.directorGeneral} role="Director general" dept="Development" date="Apr 10, 2026" prio="High" status="To Do" />
              <TaskRow name="Prepare Quarterly Report" author={userData.planningDirector} role="Planning Director" dept="Development" date="Apr 12, 2026" prio="Medium" status="In Progress" />
              <TaskRow name="Security Audit" author={userData.deputyDirector} role="Deputy Director general" dept="Development" date="Apr 6, 2026" prio="Urgent" status="To Do" />
            </tbody>
          </table>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white rounded-[7px] p-8 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-700 mb-6 text-lg">Latest Notices</h3>
          <div className="space-y-4">
            <NoticeCard title="System Maintenance" tag="Urgent" color="bg-[#D92D20]" text="Scheduled system maintenance on April 10, 2026 from 2:00 AM to 4:00 AM." time="Posted 2 hours ago" bg="bg-[#FEF3F2]" />
            <NoticeCard title="New AI Policy Guidelines" tag="Info" color="bg-[#143481]" text="Updated AI development and deployment guidelines are now available." time="Posted 2 hours ago" bg="bg-[#EFF8FF]" />
            <NoticeCard title="Team Building Event" tag="Event" color="bg-[#039855]" text="Join us for our annual team building retreat next month." time="Posted 5 hours ago" bg="bg-[#ECFDF3]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* HELPER COMPONENTS */

function ServiceButton({ label, iconPath }: { label: string; iconPath: string }) {
  return (
    <div className="bg-[#F59E0B] rounded-[20px] p-4 flex flex-col items-start justify-start gap-3 shadow-lg hover:translate-y-[-2px] transition-all cursor-pointer aspect-square w-full">
      <div className="bg-white p-2 rounded-full shadow-md flex items-center justify-center">
        <img src={iconPath} className="w-5 h-5" alt={label} />
      </div>
      <span className="text-[11px] font-bold capitalize tracking-wide text-white leading-tight">
        {label}
      </span>
    </div>
  );
}

function StatCard({ title, val, trend, iconPath, isMessage, trendColor = "text-slate-400" }: any) {
  return (
    <div className="bg-white p-5 rounded-[7px] border border-slate-50 shadow-sm flex flex-col justify-between h-36">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded-[7px] bg-[#143481] flex items-center justify-center overflow-hidden">
               <img src={iconPath} className="w-2.5 h-2.5 invert" alt="" />
            </div>
            <p className="text-[10px] font-bold text-[#143481]">{title}</p>
          </div>
          <p className="text-[28px] font-black text-[#143481] leading-tight">{val}</p>
        </div>
      </div>
      <p className={`text-[10px] font-bold ${isMessage ? 'text-slate-400' : trendColor}`}>{trend}</p>
    </div>
  );
}

function TaskRow({ name, author, role, dept, date, prio, status }: any) {
  const getPrioColor = (p: string) => {
    if (p === 'Urgent') return 'bg-red-50 text-red-600';
    if (p === 'High') return 'bg-orange-50 text-orange-600';
    return 'bg-blue-50 text-blue-600';
  };
  const getStatusColor = (s: string) => s === 'To Do' ? 'text-orange-600' : 'text-blue-600';
  
  return (
    <tr className="border-b border-slate-50 group transition-colors">
      <td className="py-5 font-bold text-slate-600">{name}</td>
      <td className="py-5">
        <div className="font-bold text-slate-700 leading-tight">{author}</div>
        <div className="text-[9px] text-slate-300 font-bold capitalize">{role}</div>
      </td>
      <td className="py-5 text-slate-400 font-bold">{dept}</td>
      <td className="py-5 text-slate-400 font-bold">{date}</td>
      <td className="py-5 text-center">
        <span className={`px-4 py-1.5 rounded-[7px] text-[10px] font-black ${getPrioColor(prio)}`}>{prio}</span>
      </td>
      <td className="py-5 text-center font-black text-[10px] whitespace-nowrap">
        <span className={getStatusColor(status)}>{status}</span>
      </td>
      <td className="py-5 text-right">
        <img src="/icons/more_vertical.svg" className="w-4 h-4 ml-auto opacity-20 cursor-pointer" alt="" />
      </td>
    </tr>
  );
}

function NoticeCard({ title, tag, color, text, time, bg }: any) {
  return (
    <div className={`${bg} rounded-[7px] p-5 space-y-3`}>
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-[#143481] text-[14px]">{title}</h4>
        <span className={`${color} text-white text-[9px] font-black px-3 py-1 rounded-[7px] capitalize tracking-wider`}>{tag}</span>
      </div>
      <p className="text-[12px] text-slate-500 leading-normal font-medium">{text}</p>
      <p className="text-[10px] text-slate-300 font-bold">{time}</p>
    </div>
  );
}

function LegendItem({ color, label, val }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`w-4 h-1.5 rounded-[7px] ${color}`} />
        <span className="text-[11px] font-bold text-slate-300">{label}</span>
      </div>
      <span className="text-[11px] font-black text-slate-600">{val}</span>
    </div>
  );
}