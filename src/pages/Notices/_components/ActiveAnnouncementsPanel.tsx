import React from 'react';
import { Bell } from 'lucide-react';
import AnnouncementCard from './AnnouncementCard';
import { activeAnnouncements } from '../_data/notices';

export default function ActiveAnnouncementsPanel() {
  return (
    <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Bell size={20} className="text-[#143481]" />
          <h3 className="text-xl font-extrabold text-[#143481]">Active Announcements</h3>
        </div>
        <div className="px-4 py-2 rounded-lg bg-green-100 border border-green-300 text-green-600 text-sm font-semibold">
          Auto Expiry
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-3 flex flex-col gap-3">
        {activeAnnouncements.map((a) => (
          <AnnouncementCard key={a.id} announcement={a} />
        ))}
      </div>
    </div>
  );
}
