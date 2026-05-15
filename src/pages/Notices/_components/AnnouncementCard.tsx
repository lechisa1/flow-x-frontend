import React from 'react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';

export interface Announcement {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  /** ISO or formatted date string, e.g. "May 4, 2026, 12:04 PM" */
  publishedAt: string;
  author: string;
  /** ISO or formatted date string, e.g. "May 14, 2026, 12:04 PM" */
  expiresAt: string;
}

interface AnnouncementCardProps {
  announcement: Announcement;
  onDetail?: (a: Announcement) => void;
}

export default function AnnouncementCard({ announcement, onDetail }: AnnouncementCardProps) {
  return (
    <div className="bg-white rounded-2xl border drop-shadow-md hover:shadow-md transition-all duration-200 px-5 py-4 flex flex-col gap-2.5 group">
      {/* Row 1 — title + time-ago */}
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-bold text-[#143481] text-xl font-title leading-snug flex-1 group-hover:text-[#1a42a8] transition-colors">
          {announcement.title}
        </h4>
        <div className="flex items-center gap-1.5 text-gray-600 text-sm whitespace-nowrap flex-none mt-0.5">
          <Clock size={13} />
          <span>{announcement.timeAgo}</span>
        </div>
      </div>

      {/* Row 2 — description */}
      <p className="text-sm font-normal text-gray-600 leading-7">
        {announcement.description}
      </p>

      {/* Row 3 — metadata + Detail button */}
      <div className="flex items-center justify-between gap-2 flex-wrap mt-0.5">
        <div className="flex items-center gap-1.5 text-[#F97316] text-sm font-medium">
          <Calendar size={14} className="flex-none" />
          <span>
            {announcement.publishedAt}
            <span className="text-gray-600 mx-2">
              |
              {" "}
              By {announcement.author}
              |
              {" "}
            </span>
            Expires {announcement.expiresAt}
          </span>
        </div>

        <button
          onClick={() => onDetail?.(announcement)}
          className="flex items-center gap-1.5 text-[#143481] font-bold text-sm hover:gap-2.5 transition-all duration-200 flex-none"
        >
          Detail
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
