import React, { useState } from 'react';
import { Calendar, Clock, Eye, Pencil } from 'lucide-react';

export interface ManagerNotice {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  date: string;
  category: string;
  isActive?: boolean;
  views?: number;
}

interface ManagerNoticeCardProps {
  notice: ManagerNotice;
  onEdit?: (notice: ManagerNotice) => void;
}

const CATEGORY_STYLES: Record<string, string> = {
  Event:        'text-purple-700 bg-purple-50 border-purple-200',
  HR:           'text-blue-700 bg-blue-50 border-blue-200',
  Announcement: 'text-orange-700 bg-orange-50 border-orange-200',
  IT:           'text-teal-700 bg-teal-50 border-teal-200',
  Safety:       'text-red-700 bg-red-50 border-red-200',
  Library:      'text-green-700 bg-green-50 border-green-200',
};

const THRESHOLD = 180;

export default function ManagerNoticeCard({ notice, onEdit }: ManagerNoticeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const categoryStyle = CATEGORY_STYLES[notice.category] ?? 'text-gray-600 bg-gray-100 border-gray-200';
  const isLong = notice.description.length > THRESHOLD;

  return (
    <div className="bg-white drop-shadow-md h-fit rounded-xl border border-gray-200 p-4 flex flex-col gap-2.5 hover:shadow-md transition-all duration-200 group">
      {/* Top Row — title + badge/timestamp */}
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-bold text-[#143481] text-lg font-title leading-snug flex-1 group-hover:text-[#1a42a8] transition-colors">
          {notice.title}
        </h4>

        {notice.isActive ? (
          <span className="flex items-center gap-1.5 bg-[#22C55E] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex-none shadow-sm">
            <span className="w-1.5 h-1.5 bg-white rounded-full inline-block" />
            Active
          </span>
        ) : (
          <div className="flex items-center gap-1 text-base text-gray-800 flex-none whitespace-nowrap">
            <Clock size={15} />
            <span>{notice.timeAgo}</span>
          </div>
        )}
      </div>

      {/* Description — clamped to 3 lines unless expanded */}
      <div>
        <p
          className={`text-sm text-gray-900 leading-relaxed transition-all duration-200 ${
            expanded ? '' : 'line-clamp-3'
          }`}
        >
          {notice.description}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-1 text-xs font-semibold text-[#143481] hover:underline focus:outline-none"
          >
            {expanded ? 'less' : 'more'}
          </button>
        )}
      </div>

      {/* Date + Category */}
      <div className="flex items-center gap-3 flex-wrap text-[11px] text-gray-400 mt-0.5">
        {notice.isActive && notice.views !== undefined && (
          <div className="flex items-center gap-1 text-gray-700 text-base">
            <Eye size={15} />
            <span>{notice.views}</span>
          </div>
        )}
        <span className="flex items-center gap-1 text-sm text-gray-800">
          <span><Calendar size={15} /></span>
          <span>{notice.date}</span>
        </span>
        <span
          className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold border text-[10px] ${categoryStyle}`}
        >
          <span>🏷</span>
          {notice.category}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mt-0.5" />

      {/* Actions — Edit only, Detail removed */}
      <div className="flex justify-end items-center">
        <button
          onClick={() => onEdit?.(notice)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#143481] font-medium transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-50 border hover:border-gray-200"
        >
          <Pencil size={13} />
          Edit
        </button>
      </div>
    </div>
  );
}
