import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, Clock, Bell, Users, Calendar, 
  MoreHorizontal, ChevronDown, MoreVertical, 
  SlidersHorizontal, HelpCircle, PlayCircle, Hash
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';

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
  // 1. State for dynamic data
  const [stats, setStats] = useState({
    unread: "00",
    activeTasks: "00",
    totalUsers: 0
  });

  // 2. Fix ESLint by using useEffect and setStats
  useEffect(() => {
    // Simulating an API data fetch
    const loadDashboardData = () => {
      setTimeout(() => {
        setStats({
          unread: "06",
          activeTasks: "12",
          totalUsers: 1250
        });
      }, 800); // Small delay to feel realistic
    };

    loadDashboardData();
  }, []); // Runs once on mount

  return (
    <div className="space-y-6 bg-[#F8FAFC] min-h-screen p-6">
      <header className="mb-6">
        <h1 className="text-[28px] font-bold text-[#143481]">Dashboard</h1>
        <p className="text-slate-400 text-sm font-medium -mt-1">Welcome back to EAII Connect</p>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN: SERVICES */}
        <div className="col-span-12 lg:col-span-3 bg-[#143481] rounded-[32px] p-6 text-white relative overflow-hidden flex flex-col min-h-[400px]">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Services</h2>
              <button className="bg-white/10 px-3 py-1 rounded-lg text-[10px] border border-white/20 flex items-center gap-1">
                Export <ChevronDown size={12} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <ServiceButton label="Message" icon={MessageSquare} />
              <ServiceButton label="Task" icon={Hash} />
              <ServiceButton label="Forum" icon={Bell} />
              <ServiceButton label="Resource" icon={Users} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full opacity-20">
            <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-32">
              <path fill="white" d="M0,80 C150,150 350,0 500,80 L500,150 L0,150 Z"></path>
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN: STATS & GRAPHS */}
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <StatCard title="Unread Messages" val={stats.unread} trend="From 4 channels" icon={MessageSquare} />
            <StatCard title="Active Tasks" val={stats.activeTasks} trend="+23% vs last month" icon={PlayCircle} iconColor="text-blue-500" />
            <StatCard title="Pending Review" val="06" trend="+2% vs last month" icon={Clock} />
            <StatCard title="Active Notices" val="06" trend="2 urgent" icon={Bell} />
            <StatCard title="Forum Discussions" val="06" trend="New replies today" icon={MessageSquare} />
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Area Chart */}
            <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm relative">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-700">User Growth</h3>
                  <HelpCircle size={14} className="text-slate-300" />
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-slate-300 uppercase">Provisions Month</span>
                  <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-[10px] font-bold text-slate-600">
                    April 2026 <Calendar size={12} className="text-[#143481]" />
                  </div>
                  <MoreHorizontal size={18} className="text-slate-300 cursor-pointer" />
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
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#CBD5E1', fontWeight: 600}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#CBD5E1', fontWeight: 600}} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="current" stroke="#143481" strokeWidth={3} fill="url(#colorUsers)" />
                    <Area type="monotone" dataKey="previous" stroke="#E2E8F0" strokeWidth={2} fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Donut Chart */}
            <div className="col-span-12 lg:col-span-4 bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-700">Total Users</h3>
                <div className="bg-slate-50 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer">Monthly <ChevronDown size={10}/></div>
              </div>
              <div className="relative w-36 h-36 mx-auto mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#F1F5F9" strokeWidth="4" />
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#143481" strokeWidth="4" strokeDasharray="75 100" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="20 100" strokeDashoffset="-75" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-slate-800">{stats.totalUsers}</span>
                  <span className="text-[8px] font-bold text-slate-400 uppercase">Registered</span>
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

      {/* BOTTOM ROW: TASKS & NOTICES */}
      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm overflow-x-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-700">Recent Tasks</h3>
            <div className="flex items-center gap-4">
              <button className="text-[#143481] text-xs font-bold hover:underline">View All Tasks</button>
              <SlidersHorizontal size={16} className="text-slate-400 cursor-pointer" />
            </div>
          </div>
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="text-[10px] font-black text-slate-300 uppercase tracking-widest border-b border-slate-50">
                <th className="pb-4">Task</th>
                <th className="pb-4">Assigned By</th>
                <th className="pb-4">Assigned to</th>
                <th className="pb-4 text-center">Due Date</th>
                <th className="pb-4 text-center">Priority</th>
                <th className="pb-4 text-center">Status</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              <TaskRow name="Review AI Model Performance" author="Dr. Abebe Kebede" role="Deputy Director general" dept="Research" date="Apr 8, 2026" prio="Medium" status="In Progress" />
              <TaskRow name="Update Documentation" author="Dr. Ashenafi Girma" role="Director general" dept="Development" date="Apr 10, 2026" prio="High" status="To Do" />
              <TaskRow name="Prepare Quarterly Report" author="Samson K." role="Planning Director" dept="Planning" date="Apr 12, 2026" prio="Medium" status="In Progress" />
            </tbody>
          </table>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-700 mb-6">Latest Notices</h3>
          <div className="space-y-4">
            <NoticeCard title="System Maintenance" tag="Urgent" color="bg-red-600" text="Scheduled system maintenance on April 10, 2026 from 2:00 AM to 4:00 AM." time="Posted 2 hours ago" bg="bg-red-50" />
            <NoticeCard title="New AI Policy Guidelines" tag="Info" color="bg-[#143481]" text="Updated AI development and deployment guidelines are now available." time="Posted 2 hours ago" bg="bg-blue-50" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* HELPER COMPONENTS */
function ServiceButton({ label, icon: Icon }: any) {
  return (
    <div className="bg-[#F59E0B] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform cursor-pointer">
      <div className="bg-white/20 p-2 rounded-xl"><Icon size={20} /></div>
      <span className="text-[10px] font-black uppercase tracking-wider">{label}</span>
    </div>
  );
}

function StatCard({ title, val, trend, icon: Icon, iconColor }: any) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-50 shadow-sm h-32 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{title}</p>
          <p className="text-2xl font-black text-[#143481]">{val}</p>
        </div>
        <div className={`p-2 rounded-lg bg-slate-50 ${iconColor || 'text-[#143481]'}`}><Icon size={16} /></div>
      </div>
      <p className="text-[9px] font-bold text-slate-300 italic">{trend}</p>
    </div>
  );
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-xl border border-slate-50 px-4 py-2 rounded-xl text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase">Value</p>
        <p className="text-xl font-black text-[#143481]">{payload[0].value}</p>
        <div className="w-1.5 h-1.5 bg-[#143481] rounded-full mx-auto mt-1"></div>
      </div>
    );
  }
  return null;
}

function TaskRow({ name, author, role, dept, date, prio, status }: any) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
      <td className="py-4 font-bold text-slate-700">{name}</td>
      <td className="py-4">
        <div className="font-bold text-slate-700">{author}</div>
        <div className="text-[9px] text-slate-400">{role}</div>
      </td>
      <td className="py-4 text-slate-400 font-bold">{dept}</td>
      <td className="py-4 text-center text-slate-400 font-bold">{date}</td>
      <td className="py-4 text-center">
        <span className={`px-3 py-1 rounded text-[10px] font-black ${prio === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>{prio}</span>
      </td>
      <td className="py-4 text-center">
        <span className={`px-3 py-1 rounded text-[10px] font-black ${status === 'To Do' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>{status}</span>
      </td>
      <td className="py-4 text-right"><MoreVertical size={16} className="text-slate-300 ml-auto cursor-pointer" /></td>
    </tr>
  );
}

function NoticeCard({ title, tag, color, text, time, bg }: any) {
  return (
    <div className={`${bg} rounded-2xl p-4 space-y-2`}>
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-[#143481] text-xs">{title}</h4>
        <span className={`${color} text-white text-[8px] font-black px-2 py-0.5 rounded-md`}>{tag}</span>
      </div>
      <p className="text-[10px] text-slate-500 leading-tight font-medium">{text}</p>
      <p className="text-[9px] text-slate-300 font-bold">{time}</p>
    </div>
  );
}

function LegendItem({ color, label, val }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`w-3 h-1.5 rounded-full ${color}`} />
        <span className="text-[10px] font-bold text-slate-300">{label}</span>
      </div>
      <span className="text-[10px] font-black text-slate-600">{val}</span>
    </div>
  );
}