import React, { useState } from 'react';
import { Plus, Bell } from 'lucide-react';
import NoticeCard from './_components/NoticeCard';
import NoticeStats from './_components/NoticeStats';
import RecentActivity from './_components/RecentActivity';

interface Notice {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  priority: 'high' | 'normal' | 'low';
  unread: boolean;
}

const myNotices: Notice[] = [
  {
    id: '1',
    title: 'Project Deadline Reminder',
    description: 'Please submit your EIC Project phase II report by May 15th, 2026. Ensure all deliverables are included and properly formatted.',
    date: '2026-05-10',
    author: 'Kibrom Daba',
    priority: 'high',
    unread: true,
  },
  {
    id: '2',
    title: 'Meeting Schedule Update',
    description: 'Weekly team meetings have been rescheduled to Thursdays at 2:00 PM starting next week. Please update your calendars accordingly.',
    date: '2026-05-09',
    author: 'Eshetu Lema',
    priority: 'normal',
    unread: true,
  },
  {
    id: '3',
    title: 'New Research Guidelines',
    description: 'Updated research methodology guidelines have been published. Please review the new protocols before starting new projects.',
    date: '2026-05-08',
    author: 'Research Department',
    priority: 'normal',
    unread: false,
  },
  {
    id: '4',
    title: 'Training Session Reminder',
    description: 'Data visualization training session tomorrow at 10:00 AM in Conference Room B. Attendance is mandatory for all research staff.',
    date: '2026-05-07',
    author: 'HR Department',
    priority: 'low',
    unread: false,
  },
];

const activeAnnouncements: Notice[] = [
  {
    id: '1',
    title: 'System Maintenance Scheduled',
    description: 'The research database will undergo maintenance on May 20th from 10:00 PM to 2:00 AM. Please save your work before this time.',
    date: '2026-05-10',
    author: 'IT Department',
    priority: 'high',
    unread: true,
  },
  {
    id: '2',
    title: 'New Equipment Available',
    description: 'New high-performance computing servers have been installed in the data center. Researchers can now request access for computationally intensive projects.',
    date: '2026-05-09',
    author: 'Facilities',
    priority: 'normal',
    unread: false,
  },
  {
    id: '3',
    title: 'Conference Registration Open',
    description: 'Registration for the International Research Conference 2026 is now open. Early bird deadline is June 1st. Contact admin for funding approval.',
    date: '2026-05-08',
    author: 'Conference Committee',
    priority: 'normal',
    unread: false,
  },
  {
    id: '4',
    title: 'Library Hours Extended',
    description: 'The research library will now be open on weekends from 9:00 AM to 5:00 PM starting this Saturday.',
    date: '2026-05-07',
    author: 'Library Services',
    priority: 'low',
    unread: false,
  },
  {
    id: '5',
    title: 'Safety Protocol Update',
    description: 'Updated laboratory safety protocols have been implemented. Please complete the mandatory safety training by the end of this month.',
    date: '2026-05-06',
    author: 'Safety Office',
    priority: 'high',
    unread: false,
  },
];

export default function Notices() {
  const [viewMode, setViewMode] = useState<'expert' | 'manager'>('expert');

  const handleViewModeChange = (mode: 'expert' | 'manager') => {
    setViewMode(mode);
  };

  return (
    <div className="h-[calc(100vh-200px)] rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center pb-4">
        <h1 className="text-2xl font-title font-semibold text-[#143481]">Notices</h1>
        
        <div className="flex items-center gap-3">
          {/* Expert / Manager Tab Toggle */}
          <div
            className="flex items-center rounded-xl p-1 gap-1"
            style={{ background: 'rgba(20,52,129,0.08)', border: '1px solid rgba(20,52,129,0.12)' }}
          >
            {(['expert', 'manager'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => handleViewModeChange(mode)}
                className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                  viewMode === mode ? 'bg-[#143481] text-white shadow-md' : 'text-[#143481] hover:bg-white/60'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Expert View */}
      {viewMode === 'expert' && (
        <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
          {/* My Notice Section */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#143481]">My Notice</h3>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {myNotices.filter(n => n.unread).length}
                  </span>
                </div>
                <button className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm">
                  <Plus size={16} />
                  New Notice
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-2 space-y-3">
              {myNotices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>
          </div>

          {/* Active Announcements Section */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-[#143481]" />
                <h3 className="text-xl font-extrabold text-[#143481]">Active Announcements</h3>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-2 space-y-3">
              {activeAnnouncements.map((announcement) => (
                <NoticeCard key={announcement.id} notice={announcement} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Manager View */}
      {viewMode === 'manager' && (
        <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
          {/* Stats Section */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-[#143481]">Dashboard</h3>
                <button className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm">
                  <Plus size={16} />
                  New Notice
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-2">
              <NoticeStats />
              <RecentActivity />
            </div>
          </div>

          {/* Active Announcements Section */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-[#143481]" />
                <h3 className="text-xl font-extrabold text-[#143481]">Active Announcements</h3>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-2 space-y-3">
              {activeAnnouncements.map((announcement) => (
                <NoticeCard key={announcement.id} notice={announcement} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
