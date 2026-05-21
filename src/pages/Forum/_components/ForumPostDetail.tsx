import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Send } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { MOCK_POSTS } from './forumData';
import FeaturedForums from './FeaturedForums';

interface Comment {
  id: string;
  author: string;
  date: string;
  text: string;
  parentId?: string;       // set when this is a reply
  replyToAuthor?: string;  // the author being replied to
  replyToText?: string;    // one-line preview of the parent message
  likes?: number;
}

const AVATAR_COLORS = [
  '#143481', '#0891b2', '#7c3aed', '#be185d', '#15803d', '#b45309',
];

function avatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

const SEED_COMMENTS: Record<string, Comment[]> = {
  '1': [
    {
      id: 'c1',
      author: 'John The Wick',
      date: 'May 4',
      text: 'This really resonated with me. The framework you laid out is exactly what most teams are missing — intentionality at scale.',
      likes: 14,
    },
    {
      id: 'c2',
      author: 'Omar Al-Rashid',
      date: 'May 4',
      text: 'Well said. The key word is *deliberate*. Most people are just passengers in their own careers.',
      likes: 9,
    },
    {
      id: 'c3',
      author: 'Priya Menon',
      date: 'May 5',
      text: 'Totally agree with Omar — the "passenger" analogy is spot on. I shared this with my whole team.',
      parentId: 'c2',
      replyToAuthor: 'Omar Al-Rashid',
      replyToText: 'Well said. The key word is *deliberate*. Most people are just passengers in their own careers.',
      likes: 5,
    },
    {
      id: 'c4',
      author: 'Layla Hassan',
      date: 'May 5',
      text: 'Priya that is such a good point! It clicked for me the moment I saw it framed that way.',
      parentId: 'c3',
      replyToAuthor: 'Priya Menon',
      replyToText: 'Totally agree with Omar — the "passenger" analogy is spot on. I shared this with my whole team.',
      likes: 2,
    },
  ],
  '5': [
    {
      id: 'c5',
      author: 'James Okoye',
      date: 'Apr 23',
      text: 'The idempotency point saved us last week. Wish I had read this sooner.',
      likes: 11,
    },
    {
      id: 'c6',
      author: 'Layla Hassan',
      date: 'Apr 24',
      text: 'Rate limit edge cases are the worst. We got burned by this badly.',
      likes: 6,
    },
    {
      id: 'c7',
      author: 'Priya Menon',
      date: 'Apr 24',
      text: 'Same here James — the retry-with-backoff section is a must read for any backend team.',
      parentId: 'c5',
      replyToAuthor: 'James Okoye',
      replyToText: 'The idempotency point saved us last week. Wish I had read this sooner.',
      likes: 3,
    },
    {
      id: 'c8',
      author: 'Omar Al-Rashid',
      date: 'Apr 25',
      text: 'Priya completely right. Bookmarking this for our next sprint retro.',
      parentId: 'c7',
      replyToAuthor: 'Priya Menon',
      replyToText: 'Same here James — the retry-with-backoff section is a must read for any backend team.',
      likes: 1,
    },
  ],
};

// ── Main component ────────────────────────────────────────────────────────────
export default function ForumPostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = MOCK_POSTS.find((p) => p.id === id);

  const [comments, setComments] = useState<Comment[]>(SEED_COMMENTS[id ?? ''] ?? []);
  const [commentLikes, setCommentLikes] = useState<Record<string, { liked: boolean; count: number }>>(
    () => Object.fromEntries(
      (SEED_COMMENTS[id ?? ''] ?? []).map((c) => [c.id, { liked: false, count: c.likes ?? 0 }])
    )
  );
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post?.likes ?? 0);
  const [bookmarked, setBookmarked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');


  if (!post) {
    return (
      <div className="max-w-2xl mx-auto mt-16 text-center text-gray-400">
        <p>Post not found.</p>
        <button onClick={() => navigate('/forum')} className="mt-4 text-[#143481] bg-transparent border-none cursor-pointer font-bold">
          ← Back to Forum
        </button>
      </div>
    );
  }

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleComment = () => {
    const text = commentText.trim();
    if (!text) return;
    const userName = localStorage.getItem('userName') || 'You';
    setComments((prev) => [...prev, { id: `c${Date.now()}`, author: userName, date: 'Just now', text }]);
    setCommentText('');
  };

  const handleReply = (parentComment: Comment) => {
    const text = replyText.trim();
    if (!text) return;
    const userName = localStorage.getItem('userName') || 'You';
    const newReply: Comment = {
      id: `c${Date.now()}`,
      author: userName,
      date: 'Just now',
      text,
      parentId: parentComment.id,
      replyToAuthor: parentComment.author,
      replyToText: parentComment.text,
      likes: 0,
    };
    setComments((prev) => {
      // insert right after the parent comment
      const idx = prev.findIndex((c) => c.id === parentComment.id);
      const next = [...prev];
      next.splice(idx + 1, 0, newReply);
      return next;
    });
    setCommentLikes((prev) => ({ ...prev, [newReply.id]: { liked: false, count: 0 } }));
    setReplyText('');
    setReplyingToId(null);
  };

  const scrollToComments = () =>
    document.getElementById('comments-section')?.scrollIntoView({ behavior: 'smooth' });

  function renderContent(text: string) {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      const rendered = parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part);
      if (line.trim() === '') return <br key={i} />;
      return (
        <p key={i} className="mb-4 leading-relaxed text-gray-900 text-base">
          {rendered}
        </p>
      );
    });
  }




  return (
    <div className="min-h-screen w-full">
      <div className=" mx-auto px-6 flex gap-6 items-start">

        {/* ── Left: article column ── */}
        <div className="flex-1 max-w-3xl min-w-0">
          <div className="border-x border-gray-700/15 bg-white pb-16 p-8">
            <span className="inline-block h-fit bg-indigo-600/10 mb-2 text-primary text-xs font-bold px-[0.65rem] py-[0.2rem] rounded-full uppercase tracking-[0.04em]">
              {post.category}
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight">
              {post.title}
            </h1>

            {/* Author row */}
            <div className="flex justify-between mt-8 mb-6">
              <div className="flex items-center gap-3">
                {post.authorAvatar ? (
                  <img
                    src={post.authorAvatar}
                    alt={post.author}
                    className="size-10 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div
                    className="size-12 rounded-full flex items-center justify-center font-bold text-[0.8rem] text-white shrink-0 tracking-[0.03em]"
                    style={{ background: avatarColor(post.author) }}
                  >
                    {getInitials(post.author)}
                  </div>
                )}
                <div className="flex flex-col gap-0 -space-y-0.5">
                  <span className="font-bold text-xl">{post.author}</span>
                  {post.authorRole && (
                    <span className="text-gray-600 text-sm">{post.authorRole}</span>
                  )}
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <span className="text-gray-600 text-sm ml-auto">{post.date} at 3:45 A.M</span>
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 bg-transparent border-none cursor-pointer font-semibold text-sm p-0 transition-colors duration-150 ${liked ? 'text-rose-600' : 'text-gray-400'}`}
                >
                  <Heart size={17} fill={liked ? '#e11d48' : 'none'} />
                  {likes}
                </button>

                <button
                  onClick={scrollToComments}
                  className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer text-gray-400 text-sm p-0"
                >
                  <MessageCircle size={17} />
                  {comments.length}
                </button>
                <div className="ml-auto flex gap-3">
                  <button
                    onClick={() => setBookmarked}
                    className={`bg-transparent border-none cursor-pointer p-0 transition-colors duration-150 ${bookmarked ? 'text-[#143481]' : 'text-gray-300'}`}
                  >
                    <Bookmark size={18} fill={bookmarked ? '#143481' : 'none'} />
                  </button>
                  <button className="bg-transparent border-none cursor-pointer p-0 text-gray-300">
                    <Share2 size={18} />
                  </button>
                </div>

              </div>
            </div>


            {post.coverImage && (
              <div className="mb-8 rounded-lg overflow-hidden">
                <img src={post.coverImage} alt={post.title} className="w-full object-cover max-h-[400px]" />
              </div>
            )}

            <div className="mb-7 border-b pb-5">
              {renderContent(post.content)}
            </div>
            <div id="comments-section">
              <h2 className="text-lg font-extrabold text-gray-900 mb-3 tracking-tight">
                {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}, What do you think Solomon?
              </h2>
              <div className="flex gap-3 mb-6 items-start">

                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleComment(); }}
                    placeholder="Write a comment… (Ctrl+Enter to post)"
                    rows={3}
                    className="w-full border-2 bg-gray-100/60 min-h-48 border-gray-400 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 outline-none resize-y leading-relaxed box-border transition-colors duration-150 focus:border-[#143481]"
                  />
                  <div className="flex mt-2">
                    <button
                      onClick={handleComment}
                      disabled={!commentText.trim()}
                      className={`flex items-center gap-1.5 border-none rounded-full px-4 py-1.5 text-sm font-bold transition-all duration-150
                        ${commentText.trim() ? 'bg-[#143481] text-white cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                      <Send size={13} />
                      Post Comment
                    </button>
                  </div>
                </div>
              </div>

              {/* Comment list */}
              <div className="flex flex-col gap-5">
                {comments.map((c) => {
                  const isReply = !!c.parentId;
                  const likeState = commentLikes[c.id] ?? { liked: false, count: c.likes ?? 0 };

                  const toggleCommentLike = () => {
                    setCommentLikes((prev) => ({
                      ...prev,
                      [c.id]: {
                        liked: !likeState.liked,
                        count: likeState.liked ? likeState.count - 1 : likeState.count + 1,
                      },
                    }));
                  };

                  return (
                    <div
                      key={c.id}
                      className={isReply ? 'ml-10 px-3 py-2 border-l-2 bg-gray-200/20  border-gray-300' : ''}
                    >
                      <div className="flex gap-3">
                        {/* Avatar — slightly smaller for replies */}
                        <div
                          className={`rounded-full flex items-center justify-center font-extrabold text-white shrink-0 ${isReply ? 'size-8 text-[0.6rem]' : 'size-11 text-xs'
                            }`}
                          style={{ background: avatarColor(c.author) }}
                        >
                          {getInitials(c.author)}
                        </div>

                        <div className="flex-1">
                          {/* Quoted message block */}
                          {isReply && c.replyToAuthor && (
                            <div className="flex gap-2 mb-2 rounded-md bg-white border border-indigo-100 px-3 py-1.5  overflow-hidden">
                              <div className="w-0.5 rounded-full bg-primary shrink-0" />
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-primary leading-tight">
                                  {c.replyToAuthor}
                                </span>
                                <span className="block text-[0.72rem] text-gray-500 leading-snug">
                                  {c.replyToText ?? ''}
                                </span>
                              </div>
                            </div>
                          )}

                          <div className="flex items-baseline gap-2 mb-1">
                            <span className={`font-bold text-gray-900 ${isReply ? 'text-sm' : 'text-base'}`}>
                              {c.author}
                            </span>
                            <span className="text-xs text-gray-300">{c.date}</span>
                          </div>

                          <p className={`text-gray-700 leading-relaxed m-0 ${isReply ? 'text-[0.82rem]' : 'text-sm'}`}>
                            {c.text}
                          </p>

                          {/* Actions */}
                          <div className="flex gap-3 mt-2">
                            <button
                              onClick={toggleCommentLike}
                              className={`flex items-center gap-1 bg-transparent border-none cursor-pointer text-xs p-0 font-semibold transition-colors duration-150 ${likeState.liked ? 'text-rose-500' : 'text-gray-400 hover:text-rose-400'
                                }`}
                            >
                              <Heart size={14} fill={likeState.liked ? '#F7941D' : 'none'} />
                              {likeState.count > 0 ? likeState.count : 'Like'}
                            </button>
                            <button
                              onClick={() => {
                                setReplyingToId(replyingToId === c.id ? null : c.id);
                                setReplyText('');
                              }}
                              className={`flex items-center gap-1 bg-transparent border-none cursor-pointer text-xs font-semibold p-0 transition-colors duration-150 ${replyingToId === c.id ? 'text-[#F7941D' : 'text-gray-400 hover:text-[#F7941D]'
                                }`}
                            >
                              <MessageCircle size={14} />
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Inline reply textarea */}
                      {replyingToId === c.id && (
                        <div className="mt-3 ml-11 flex flex-col gap-2">
                          {/* Quote preview */}
                          <div className="flex items-stretch gap-2 rounded-md bg-yellow-100/70 border border-yellow-200 px-3 py-1.5 max-w-full overflow-hidden">
                            <div className="w-0.5 rounded-full bg-[#F7941D] shrink-0" />
                            <div className="min-w-0">
                              <span className="block text-[0.68rem] font-bold text-[#F7941D] leading-tight">{c.author}</span>
                              <span className="block text-[0.72rem] text-gray-500 truncate leading-snug">{c.text}</span>
                            </div>
                          </div>
                          <textarea
                            autoFocus
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleReply(c); }}
                            placeholder={`Reply to ${c.author}… (Ctrl+Enter to post)`}
                            rows={2}
                            className="w-full border-2 bg-yellow-50 border-[#F7941D] rounded-lg px-3 py-2 text-sm text-gray-800 outline-none resize-none leading-relaxed transition-colors duration-150 focus:border-[#F7941D]"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleReply(c)}
                              disabled={!replyText.trim()}
                              className={`flex items-center gap-1.5 border-none rounded-full px-3.5 py-1.5 text-sm font-bold transition-all duration-150 ${replyText.trim() ? 'bg-[#F7941D] text-white cursor-pointer hover:bg-[#F7941D]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                              <Send size={11} />
                              Post Reply
                            </button>
                            <button
                              onClick={() => { setReplyingToId(null); setReplyText(''); }}
                              className="border-none bg-transparent text-xs text-gray-400 cursor-pointer hover:text-gray-600 font-semibold px-2 py-1"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* ── Right: Featured Forums sidebar (same as ForumFeed) ── */}
        <div className="pt-4 shrink-0 sticky top-0">
          <FeaturedForums />
        </div>

      </div>
    </div>
  );
}
