import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface ForumPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar?: string;
  authorRole?: string;
  date: string;
  category: string;
  coverImage?: string;
  likes: number;
  comments: number;
  readTime: number;
}

interface ForumPostCardProps {
  post: ForumPost;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_COLORS = [
  '#143481', '#0891b2', '#7c3aed', '#be185d', '#15803d', '#b45309',
];

function avatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function ForumPostCard({ post }: ForumPostCardProps) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const [bookmarked, setBookmarked] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarked((prev) => !prev);
  };

  const goToDetail = () => navigate(`/forum/${post.id}`);

  return (
    <article className="bg-white border-b border-gray-300 py-6 transition-colors duration-150 hover:bg-gray-50/60">

      {/* Author row */}
      <div className="flex justify-between">
        <div className="flex items-center gap-[0.6rem] mb-[0.85rem]">
          {post.authorAvatar ? (
            <img
              src={post.authorAvatar}
              alt={post.author}
              className="size-10 rounded-full object-cover shrink-0"
            />
          ) : (
            <div
              className="size-10 rounded-full flex items-center justify-center font-bold text-[0.8rem] text-white shrink-0 tracking-[0.03em]"
              style={{ background: avatarColor(post.author) }}
            >
              {getInitials(post.author)}
            </div>
          )}
          <div className="flex flex-col gap-0 -space-y-0.5">
            <span className="font-bold text-lg">{post.author}</span>
            {post.authorRole && (
              <span className="text-gray-600 text-xs">{post.authorRole}</span>
            )}
          </div>
        </div>
        <div className="flex gap-4  items-start">
          <span className="text-gray-600 text-sm ml-auto">{post.date}</span>
          <span className="inline-block h-fit bg-indigo-600/15 text-primary text-xs font-bold px-[0.65rem] py-[0.2rem] rounded-full uppercase tracking-[0.04em]">
            {post.category}
          </span>
        </div>
      </div>

      {/* Category pill */}

      {/* Title */}
      <h2
        onClick={goToDetail}
        className="text-xl font-bold text-[#111] leading-[1.35] mb-1 cursor-pointer hover:text-[#143481] transition-colors duration-150"
      >
        {post.title}
      </h2>

      {/* Excerpt — 5-line clamp */}
      <a href={`/forum/${post.id}`} className="text-[0.93rem] text-gray-500 leading-[1.65] line-clamp-5 mb-2">
        {post.excerpt}
      </a>

      {/* Read more */}
      <button
        onClick={goToDetail}
        className="bg-transparent border-none p-0 text-[#143481] font-bold text-[0.85rem] cursor-pointer mb-4 inline-flex items-center gap-[0.2rem] hover:opacity-70 transition-opacity duration-150"
      >
        Read more →
      </button>

      {/* Cover image — below text, full width */}
      {post.coverImage && (
        <a href={`/forum/${post.id}`} className="rounded-xl overflow-hidden block">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-[420px] object-cover block"
          />
        </a>
      )}

      {/* Footer row */}
      <div className="flex items-center justify-between gap-5 mt-4" >
        <div className="flex gap-4 items-center">

          <span className="text-[0.78rem] text-gray-400">{post.readTime} min read</span>

          {/* Like — functional */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-[0.3rem] bg-transparent border-none cursor-pointer text-[0.82rem] p-0 transition-colors duration-150
            ${liked ? 'text-[#143481] font-bold' : 'text-gray-400 font-normal'}`}
          >
            <Heart
              size={16}
              fill={liked ? '#143481' : 'none'}
              strokeWidth={2}
              className={liked ? 'text-[#143481]' : 'text-gray-400'}
            />
            <span>{likeCount}</span>
          </button>

          {/* Comments */}
          <button
            onClick={(e) => { e.stopPropagation(); goToDetail(); }}
            className="flex items-center gap-[0.3rem] text-gray-400 bg-transparent border-none cursor-pointer text-[0.82rem] p-0"
          >
            <MessageCircle size={14} />
            <span>{post.comments}</span>
          </button>
        </div>
        <div className="flex gap-4 items-center">

          <p className='text-[0.78rem] text-gray-400 flex items-center gap-[0.3rem]'><Eye size={18} /><span className="mt-px">1000</span></p>
          {/* Bookmark */}
          <button
            onClick={handleBookmark}
            className={`flex items-center gap-[0.3rem] bg-transparent border-none cursor-pointer text-[0.82rem] p-0 transition-colors duration-150
            ${bookmarked ? 'text-[#143481] font-bold' : 'text-gray-400 font-normal'}`}
          >
            <Bookmark
              size={16}
              fill={bookmarked ? '#143481' : 'none'}
              strokeWidth={2}
              className={bookmarked ? 'text-[#143481]' : 'text-gray-400'}
            />
          </button>


          {/* Share */}
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-[0.3rem] text-gray-400 bg-transparent border-none cursor-pointer text-[0.82rem] p-0"
          >
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
