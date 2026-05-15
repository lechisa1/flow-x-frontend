import React from 'react';
import { Calendar, User } from 'lucide-react';

interface Notice {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  priority: 'high' | 'normal' | 'low';
  unread: boolean;
}

interface NoticeCardProps {
  notice: Notice;
}

export default function NoticeCard({ notice }: NoticeCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-600 border-red-200';
      case 'normal':
        return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'low':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className={`p-4 rounded-xl border transition-all hover:shadow-md ${notice.unread ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {notice.unread && (
              <div className="w-2 h-2 rounded-full bg-blue-600 flex-none" />
            )}
            <h4 className={`font-semibold text-sm ${notice.unread ? 'text-[#143481]' : 'text-gray-700'}`}>
              {notice.title}
            </h4>
          </div>
          <p className="text-xs font-normal text-gray-500 line-clamp-2 mb-2">{notice.description}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-[10px] font-semibold border ${getPriorityColor(notice.priority)} ml-2 flex-none`}>
          {notice.priority}
        </span>
      </div>
      <div className="flex items-center gap-3 text-[11px] text-gray-400">
        <div className="flex items-center gap-1">
          <Calendar size={12} />
          <span>{notice.date}</span>
        </div>
        <div className="flex items-center gap-1">
          <User size={12} />
          <span>{notice.author}</span>
        </div>
      </div>
    </div>
  );
}
