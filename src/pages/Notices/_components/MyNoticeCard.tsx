import React, { useState } from 'react';
import { CheckSquare, Pencil, Trash2, Eye, Calendar, Tag, Clock } from 'lucide-react';
import { MyNotice } from '../_data/notices';

interface MyNoticeCardProps {
  notice: MyNotice;
  onEdit?: (n: MyNotice) => void;
  onDelete?: (n: MyNotice) => void;
}

export default function MyNoticeCard({ notice, onEdit, onDelete }: MyNoticeCardProps) {
  const [expanded, setExpanded] = useState(false);

  /* Estimate whether description needs a "more" button.
     We use a character threshold — anything over ~180 chars likely wraps past 3 lines. */
  const THRESHOLD = 180;
  const isLong = notice.description.length > THRESHOLD;

  return (
    <div className="bg-white rounded-2xl border drop-shadow-md hover:shadow-md transition-all duration-200 px-6 py-5 flex flex-col gap-3">

      <div className="flex items-start justify-between gap-3">
        <h4 className="text-xl font-bold text-[#143481] font-title leading-snug flex-1">
          {notice.title}
        </h4>
        {notice.isActive && (
          <span className="flex items-center gap-1.5 bg-[#22C55E] text-white text-xs font-bold px-3 py-1 rounded-lg flex-none shadow-sm">
            <CheckSquare size={13} />
            Active
          </span>
        )}
      </div>

      {/* Description — clamped to 3 lines unless expanded */}
      <div>
        <p
          className={`text-sm font-normal text-gray-500 leading-relaxed transition-all duration-200 ${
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

      <div className="flex items-center gap-1.5 text-sm text-gray-500 flex-wrap">
        <Calendar size={14} className="flex-none" />
        <span>{notice.publishedAt}</span>
        <span className="text-gray-300 mx-1">·</span>
        <Tag size={13} className="flex-none" />
        <span>{notice.category}</span>
        <span className="text-gray-300 mx-1">·</span>
        <Clock size={13} className="flex-none" />
        <span>Expires: {notice.expiresAt}</span>
      </div>

      <div className="border-t border-gray-100" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit?.(notice)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-[#143481] hover:border-gray-300 transition-all"
          >
            <Pencil size={12} />
            Edit
          </button>

          <button
            onClick={() => onDelete?.(notice)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all"
          >
            <Trash2 size={12} />
            Delete
          </button>
        </div>

        {notice.views !== undefined && (
          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <Eye size={15} />
            <span>{notice.views}</span>
          </div>
        )}
      </div>
    </div>
  );
}
