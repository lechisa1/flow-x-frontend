import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, PenSquare, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ForumPostCard from './ForumPostCard';
import ForumPostCreation from './ForumPostCreation';
import FeaturedForums from './FeaturedForums';
import { MOCK_POSTS, CATEGORIES, VISIBLE_COUNT } from './forumData';

export default function ForumFeed() {
  useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef  = useRef<HTMLDivElement>(null);
  const feedRef       = useRef<HTMLDivElement>(null);
  const [barVisible, setBarVisible] = useState(true);
  const lastScrollY   = useRef(0);
  const ticking       = useRef(false);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ── Hide top bar on scroll down, show instantly on ANY scroll up ──────────
  // <main id="main-scroll"> in MainLayout is the actual overflow-auto scroll container.
  useEffect(() => {
    const scrollEl = document.getElementById('main-scroll');
    if (!scrollEl) return;

    function onScroll() {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y     = scrollEl!.scrollTop;
        const delta = y - lastScrollY.current;
        if (delta > 8 && y > 80) setBarVisible(false); // scrolling down → hide
        else if (delta < 0)      setBarVisible(true);  // any upward movement → show
        lastScrollY.current = y;
        ticking.current     = false;
      });
    }

    scrollEl.addEventListener('scroll', onScroll, { passive: true });
    return () => scrollEl.removeEventListener('scroll', onScroll);
  }, []);

  if (showCreate) {
    return (
      <ForumPostCreation
        onCancel={() => setShowCreate(false)}
        onSubmit={(_data, _files) => setShowCreate(false)}
      />
    );
  }

  const filtered = MOCK_POSTS.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const overflowActive = CATEGORIES.slice(VISIBLE_COUNT).includes(activeCategory);

  return (
    <div ref={feedRef} className=" w-full flex gap-6 px-6">
    <div className="min-h-screen relative" >

      {/* ── Top bar ── */}
      <div
        className="border-b bg-white/70 border-x border-gray-700/15 max-w-4xl mx-auto border-b-gray-100 sticky top-0 backdrop-blur-sm z-10 transition-transform duration-300 ease-in-out"
        style={{ transform: barVisible ? 'translateY(0)' : 'translateY(-110%)' }}
      >

        <div className="mx-auto px-6 py-[0.85rem] flex items-center gap-4">
          {/* Title */}
          <div className="flex-1">
            <h1 className="text-xl font-bold">
              EAII Community Discussions
            </h1>
            <p className="text-sm text-gray-600">
              Ideas · Knowledge · Collaborative Intelligence
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 w-80 bg-gray-100 rounded-full border border-gray-300 px-[0.9rem] py-[0.45rem]">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="border-none bg-transparent outline-none text-[0.85rem] text-gray-700 w-80"
            />
          </div>

          {/* Write button */}
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-[0.4rem] bg-[#143481] hover:bg-[#0f266a] text-white border-none rounded-full px-[1.1rem] py-2 text-[0.83rem] font-bold cursor-pointer whitespace-nowrap transition-colors duration-150"
          >
            <PenSquare size={14} />
            Write New
          </button>
        </div>

        {/* ── Category pills + More dropdown ── */}
        <div className="mx-auto px-6 pb-[0.7rem] flex items-center gap-[0.4rem]">

          {/* Visible pills */}
          {CATEGORIES.slice(0, VISIBLE_COUNT).map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setDropdownOpen(false); }}
              className={`border-none rounded-full border  px-[0.85rem] py-[0.3rem] text-[0.78rem] font-semibold cursor-pointer whitespace-nowrap transition-all duration-150
                ${activeCategory === cat
                  ? 'bg-[#143481] text-white'
                  : 'bg-gray-500/10 text-gray-500 hover:bg-gray-200'
                }`}
            >
              {cat}
            </button>
          ))}

          {/* More ▾ dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen((p) => !p)}
              className={`border-none rounded-full px-[0.85rem] py-[0.3rem] text-[0.78rem] font-semibold cursor-pointer whitespace-nowrap transition-all duration-150 flex items-center gap-[0.25rem]
                ${overflowActive
                  ? 'bg-[#143481] text-white'
                  : dropdownOpen
                  ? 'bg-gray-500/10 text-gray-500'
                  : 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20'
                }`}
            >
              {overflowActive ? activeCategory : 'More'}
              <span
                className="inline-block text-[0.65rem] leading-none transition-transform duration-200"
                style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                <ChevronDown size={17} />
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute top-[calc(100%+6px)] left-0 bg-white border border-gray-100 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.10)] min-w-[170px] z-[100] overflow-hidden animate-[fadeSlideIn_0.15s_ease]">
                <style>{`
                  @keyframes fadeSlideIn {
                    from { opacity: 0; transform: translateY(-6px); }
                    to   { opacity: 1; transform: translateY(0); }
                  }
                `}</style>
                {CATEGORIES.slice(VISIBLE_COUNT).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setDropdownOpen(false); }}
                    className={`block w-full text-left px-4 py-[0.6rem] text-[0.82rem] border-none cursor-pointer transition-colors duration-[120ms]
                      ${activeCategory === cat
                        ? 'font-bold bg-indigo-50 text-[#143481]'
                        : 'font-medium bg-transparent text-gray-700 hover:bg-gray-50'
                      }`}
                    style={{
                      borderLeft: activeCategory === cat
                        ? '3px solid #143481'
                        : '3px solid transparent',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Feed ── */}
      <div className="w-full max-w-4xl boorder-l border-x border-gray-700/15   bg-white mx-auto px-6 pb-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-[0.92rem]">
            No posts found.
          </div>
        ) : (
          filtered.map((post) => <ForumPostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
     {/* ══ Right: Featured Forums sidebar ══ */}
        <div className="pt-4 shrink-0">
          <FeaturedForums />
        </div>
    </div>
  );
}
