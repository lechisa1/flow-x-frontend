import React, { useState, useMemo } from 'react';
import { Plus, Bell, Search, ChevronDown, Megaphone } from 'lucide-react';
import NoticeCard from './_components/NoticeCard';
import ManagerNoticeCard, { ManagerNotice } from './_components/ManagerNoticeCard';

/* ─── Shared Notice type (Expert view) ─────────────────────── */
interface Notice {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  priority: 'high' | 'normal' | 'low';
  unread: boolean;
}

/* ─── Expert view data ──────────────────────────────────────── */
const myNotices: Notice[] = [
  {
    id: '1',
    title: 'Project Deadline Reminder',
    description:
      'Please submit your EIC Project phase II report by May 15th, 2026. Ensure all deliverables are included and properly formatted.',
    date: '2026-05-10',
    author: 'Kibrom Daba',
    priority: 'high',
    unread: true,
  },
  {
    id: '2',
    title: 'Meeting Schedule Update',
    description:
      'Weekly team meetings have been rescheduled to Thursdays at 2:00 PM starting next week. Please update your calendars accordingly.',
    date: '2026-05-09',
    author: 'Eshetu Lema',
    priority: 'normal',
    unread: true,
  },
  {
    id: '3',
    title: 'New Research Guidelines',
    description:
      'Updated research methodology guidelines have been published. Please review the new protocols before starting new projects.',
    date: '2026-05-08',
    author: 'Research Department',
    priority: 'normal',
    unread: false,
  },
  {
    id: '4',
    title: 'Training Session Reminder',
    description:
      'Data visualization training session tomorrow at 10:00 AM in Conference Room B. Attendance is mandatory for all research staff.',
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
    description:
      'The research database will undergo maintenance on May 20th from 10:00 PM to 2:00 AM. Please save your work before this time.',
    date: '2026-05-10',
    author: 'IT Department',
    priority: 'high',
    unread: true,
  },
  {
    id: '2',
    title: 'New Equipment Available',
    description:
      'New high-performance computing servers have been installed in the data center. Researchers can now request access for computationally intensive projects.',
    date: '2026-05-09',
    author: 'Facilities',
    priority: 'normal',
    unread: false,
  },
  {
    id: '3',
    title: 'Conference Registration Open',
    description:
      'Registration for the International Research Conference 2026 is now open. Early bird deadline is June 1st. Contact admin for funding approval.',
    date: '2026-05-08',
    author: 'Conference Committee',
    priority: 'normal',
    unread: false,
  },
  {
    id: '4',
    title: 'Library Hours Extended',
    description:
      'The research library will now be open on weekends from 9:00 AM to 5:00 PM starting this Saturday.',
    date: '2026-05-07',
    author: 'Library Services',
    priority: 'low',
    unread: false,
  },
  {
    id: '5',
    title: 'Safety Protocol Update',
    description:
      'Updated laboratory safety protocols have been implemented. Please complete the mandatory safety training by the end of this month.',
    date: '2026-05-06',
    author: 'Safety Office',
    priority: 'high',
    unread: false,
  },
];

/* ─── Manager view notice data ──────────────────────────────── */
const managerNotices: ManagerNotice[] = [
  {
    id: '1',
    title: 'Team building offsite',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 19, 11:12 AM',
    category: 'Event',
  },
  {
    id: '2',
    title: 'Library Books Return Reminder',
    description:
      'This is a reminder that all borrowed library books must be returned by December 18th. Late returns will incur a fine. Contact the librarian for renewals.',
    timeAgo: '2 hours ago',
    date: 'Apr 17, 11:12 AM',
    category: 'HR',
    isActive: true,
    views: 11,
  },
  {
    id: '3',
    title: 'Security awareness training',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 17, 11:12 AM',
    category: 'HR',
  },
  {
    id: '4',
    title: 'Cafeteria menu update',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 18, 11:12 AM',
    category: 'Announcement',
  },
  {
    id: '5',
    title: 'Cafeteria menu update',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 18, 11:12 AM',
    category: 'Announcement',
  },
  {
    id: '6',
    title: 'Team building offsite',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 19, 11:12 AM',
    category: 'Event',
  },
];

const FILTER_OPTIONS = ['All', 'Event', 'HR', 'Announcement', 'IT', 'Safety', 'Library'];

/* ─── Page Component ────────────────────────────────────────── */
export default function Notices() {
  const [viewMode, setViewMode] = useState<'expert' | 'manager'>('expert');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredNotices = useMemo(() => {
    return managerNotices.filter((n) => {
      const matchSearch =
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.description.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'All' || n.category === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return (
    <div className="h-[calc(100vh-200px)] rounded-lg m-5">
      {/* ── Page Header ── */}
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
                onClick={() => setViewMode(mode)}
                className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                  viewMode === mode
                    ? 'bg-[#143481] text-white shadow-md'
                    : 'text-[#143481] hover:bg-white/60'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          EXPERT VIEW
      ══════════════════════════════════════════ */}
      {viewMode === 'expert' && (
        <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
          {/* My Notice */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#143481]">My Notice</h3>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {myNotices.filter((n) => n.unread).length}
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

          {/* Active Announcements */}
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

      {/* ══════════════════════════════════════════
          MANAGER VIEW
      ══════════════════════════════════════════ */}
      {viewMode === 'manager' && (
        <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
          {/* ── LEFT PANEL — Notice List ── */}
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            {/* Panel Header */}
            <div className="px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="flex items-start justify-between gap-4">
                {/* Icon + Title + Subtitle */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#143481] flex items-center justify-center flex-none mt-0.5">
                    <Megaphone size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#143481] leading-tight">Notice</h3>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed max-w-xs">
                      Stay updated with the latest school news, announcements, and important
                      information.
                    </p>
                  </div>
                </div>

                {/* Create New button */}
                <button className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#1a42a8] transition-colors shadow-sm flex-none">
                  <Plus size={16} />
                  Create New
                </button>
              </div>

              {/* Search + Filter bar */}
              <div className="flex items-center gap-3 mt-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search ..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Filter dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setFilterOpen((v) => !v)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#143481] text-white text-sm font-semibold hover:bg-[#1a42a8] transition-colors"
                  >
                    {filter}
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${filterOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {filterOpen && (
                    <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-10 py-1 overflow-hidden">
                      {FILTER_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setFilter(opt);
                            setFilterOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                            filter === opt
                              ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Notice Grid */}
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4">
              {filteredNotices.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-gray-400 gap-2">
                  <Megaphone size={28} className="opacity-40" />
                  <p className="text-sm">No notices found</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {filteredNotices.map((notice) => (
                    <ManagerNoticeCard key={notice.id} notice={notice} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT PANEL — Active Announcements (unchanged) ── */}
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
