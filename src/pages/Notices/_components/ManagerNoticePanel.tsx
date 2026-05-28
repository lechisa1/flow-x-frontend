import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Search, ChevronDown, Megaphone } from 'lucide-react';
import ManagerNoticeCard from './ManagerNoticeCard';
import NoticeStats from './NoticeStats';
import CreateNoticeForm from './CreateNoticeForm';
import ActiveAnnouncementsPanel from './ActiveAnnouncementsPanel';
import { managerNotices, FILTER_OPTIONS, transformNoticeToManagerNotice } from '../_data/notices';
import { noticesService } from '../../../api/services/notices.service';

export default function ManagerNoticePanel() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const [notices, setNotices] = useState(managerNotices);

  const fetchNotices = async () => {
    try {
      const response = await noticesService.getAll();
      const transformed = response.map(transformNoticeToManagerNotice);
      setNotices(transformed);
    } catch (error) {
      console.error('Failed to fetch notices:', error);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const filteredNotices = useMemo(
    () =>
      notices.filter((n) => {
        const matchSearch =
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.description.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'All' || n.category === filter;
        return matchSearch && matchFilter;
      }),
    [search, filter, notices],
  );

  return (
    <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
      {/* ── LEFT PANEL — Notice list OR create form ── */}
      <div className="flex-1 flex flex-col gap-6">
        {showCreateForm ? (
          /* ── Create form ── */
          <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
            <CreateNoticeForm
              onClose={() => setShowCreateForm(false)}
              onSuccess={() => {
                setShowCreateForm(false);
                fetchNotices();
              }}
            />
          </div>
        ) : (
          /* ── Notice list ── */
          <>
            <NoticeStats />

            <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
              {/* Panel header */}
              <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-shrink-0">
                <div className="flex items-start justify-between gap-4">
                  {/* Icon + title */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#143481] flex items-center justify-center flex-none mt-0.5">
                      <Megaphone size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#143481] leading-tight">Notice</h3>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed max-w-xs">
                        Stay updated with the latest school news, announcements, and important information.
                      </p>
                    </div>
                  </div>

                  {/* Create button */}
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm flex-none"
                  >
                    <Plus size={16} />
                    Create New Notice
                  </button>
                </div>

                {/* Search + Filter */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex-1 relative">
                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Search ..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => setFilterOpen((v) => !v)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#143481] text-white text-sm font-semibold hover:bg-[#1a42a8] transition-colors"
                    >
                      {filter}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${filterOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {filterOpen && (
                      <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-10 py-1 overflow-hidden">
                        {FILTER_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => { setFilter(opt); setFilterOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                              filter === opt
                                ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Notice grid */}
              <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4">
                {filteredNotices.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-32 text-gray-400 gap-2">
                    <Megaphone size={28} className="opacity-40" />
                    <p className="text-sm">No notices found</p>
                  </div>
                ) : (
                  <div className="flex gap-4 items-start">
                    <div className="flex-1 flex flex-col gap-4">
                      {filteredNotices
                        .filter((_, i) => i % 2 === 0)
                        .map((n) => (
                          <ManagerNoticeCard key={n.id} notice={n} />
                        ))}
                    </div>
                    <div className="flex-1 flex flex-col gap-4">
                      {filteredNotices
                        .filter((_, i) => i % 2 !== 0)
                        .map((n) => (
                          <ManagerNoticeCard key={n.id} notice={n} />
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── RIGHT PANEL — Active Announcements ── */}
      <ActiveAnnouncementsPanel />
    </div>
  );
}
