import React from 'react';
import { MessageCircle, ThumbsUp, Eye, MoreVertical, Clock, CheckCircle } from 'lucide-react';

interface ForumPostCardProps {
  id: string;
  title: string;
  description: string;
  author: string;
  isExpert?: boolean;
  isVerified?: boolean;
  category: string;
  date: string;
  views: number;
  upvotes: number;
  comments: number;
  status?: 'published' | 'pending';
  isPinned?: boolean;
  expiresDays?: number;
  icon?: React.ReactNode;
}

export default function ForumPostCard({
  title,
  description,
  author,
  isExpert = false,
  isVerified = false,
  category,
  date,
  views,
  upvotes,
  comments,
  status = 'published',
  isPinned = false,
  expiresDays,
  icon
}: ForumPostCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
            {icon || <MessageCircle size={20} />}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title and badges */}
          <div className="flex items-start gap-2 mb-2">
            <h3 className="font-bold text-slate-800 text-lg leading-tight">{title}</h3>
            {isPinned && (
              <span className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-1 rounded-md capitalize tracking-widest">
                Pinned
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-slate-600 text-sm mb-3 line-clamp-2">{description}</p>

          {/* Author and verification */}
          <div className="flex items-center gap-2 mb-3">
            <span className="font-bold text-slate-700 text-sm">{author}</span>
            {isExpert && (
              <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-0.5 rounded-md">
                Expert
              </span>
            )}
            {isVerified && (
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle size={14} />
                <span className="text-[10px] font-medium">Verified</span>
              </div>
            )}
          </div>

          {/* Tags and metadata */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-slate-100 text-slate-700 text-[10px] font-black px-2 py-1 rounded-md">
              {category}
            </span>
            {expiresDays && (
              <span className="bg-amber-50 text-amber-700 text-[10px] font-black px-2 py-1 rounded-md flex items-center gap-1">
                <Clock size={10} />
                Expires in {expiresDays} days
              </span>
            )}
            <span className="text-slate-400 text-[10px] font-medium">{date}</span>
          </div>

          {/* Actions and engagement */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-slate-400 text-[10px]">
                <span className="flex items-center gap-1">
                  <Eye size={12} />
                  {views}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp size={12} />
                  {upvotes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={12} />
                  {comments}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className={`px-3 py-1 rounded-lg text-[10px] font-black transition-colors ${
                status === 'published' 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}>
                {status === 'published' ? (
                  <span className="flex items-center gap-1">
                    <CheckCircle size={10} />
                    Published
                  </span>
                ) : (
                  'Pending'
                )}
              </button>
              
              <button className="bg-[#1E3A8A] hover:bg-[#142a63] text-white px-3 py-1 rounded-lg text-[10px] font-black transition-colors">
                Discuss
              </button>
              
              <button className="text-slate-300 hover:text-slate-400 transition-colors">
                <MoreVertical size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
