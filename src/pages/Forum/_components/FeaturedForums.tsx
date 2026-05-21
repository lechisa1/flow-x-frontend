import React from 'react';
import { Users, ArrowRight } from 'lucide-react';
import { FEATURED_FORUMS, FeaturedForum } from './forumData';

/* ── Fallback gradient backgrounds per forum ── */
const FALLBACK_GRADIENTS: Record<string, string> = {
  ff1: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
  ff2: 'linear-gradient(135deg, #064e3b 0%, #10b981 100%)',
  ff3: 'linear-gradient(135deg, #581c87 0%, #a855f7 100%)',
};

const FALLBACK_INITIALS: Record<string, string> = {
  ff1: 'AI',
  ff2: 'EE',
  ff3: 'C&C',
};

function ForumCard({ forum }: { forum: FeaturedForum }) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      className="
        group flex items-center gap-3 p-3 rounded-xl
        hover:bg-gray-500/15 transition-colors duration-150 cursor-pointer bg-gray-100 border border-gray-200 mx-4p
      "
    >
      {/* ── Image / Fallback ── */}
      <div
        className="relative shrink-0 w-28 h-20 rounded-lg overflow-hidden"
        style={{ background: FALLBACK_GRADIENTS[forum.id] }}
      >
        {!imgError ? (
          <img
            src={forum.image}
            alt={forum.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-xs tracking-wide">
            {FALLBACK_INITIALS[forum.id]}
          </span>
        )}
      </div>

      {/* ── Title + Description ── */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold leading-snug line-clamp-1 group-hover:text-[#143481] transition-colors duration-150">
          {forum.title}
        </p>
        <p className="text-xs opacity-70 leading-snug line-clamp-2">
          {forum.description}
        </p>
        <div className="flex items-center gap-1 mt-1.5">
          <Users size={11} className="text-gray-400" />
          <span className="text-[0.68rem] text-gray-400">
            {forum.members.toLocaleString()} Interactions
          </span>
        </div>
      </div>

      {/* ── Arrow ── */}
      <ArrowRight
        size={14}
        className="shrink-0 text-gray-300 group-hover:text-[#143481] group-hover:translate-x-0.5 transition-all duration-150"
      />
    </div>
  );
}

export default function FeaturedForums() {
  return (
    <aside
      className="
        sticky top-4 w-[440px] shrink-0 px-4
        bg-white border border-gray-600/20 rounded-lg
        
      "
    >
      {/* Header */}
      <div className="px-4 pt-4 pb-2 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-700 tracking-wide">
          Popular Forums
        </h2>
      </div>

      {/* Forum list */}
      <div className="py-2 flex flex-col gap-4 mt-2">
        {FEATURED_FORUMS.map((forum) => (
          <ForumCard key={forum.id} forum={forum} />
        ))}
      </div>

      
    </aside>
  );
}
