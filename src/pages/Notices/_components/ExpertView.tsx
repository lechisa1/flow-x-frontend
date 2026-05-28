import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, ChevronDown } from 'lucide-react';
import MyNoticeCard from './MyNoticeCard';
import CreateNoticeForm from './CreateNoticeForm';
import ActiveAnnouncementsPanel from './ActiveAnnouncementsPanel';
import { myNotices, transformNoticeToMyNotice } from '../_data/notices';
import { noticesService } from '../../../api/services/notices.service';
import { organizationService } from '../../../api/services/organization.service';
import type { BackendCategory } from '../../../api/services/notices.service';
import type { OrganizationNode } from '../../../api/types/organization.types';

const SORT_OPTIONS = ['Newest', 'Oldest', 'A → Z', 'Z → A'];

const flattenOrgNodes = (nodes: OrganizationNode[]): OrganizationNode[] => {
  if (!Array.isArray(nodes)) return [];
  return nodes.reduce((acc, node) => {
    acc.push(node);
    if (node.children && node.children.length > 0) {
      acc.push(...flattenOrgNodes(node.children));
    }
    return acc;
  }, [] as OrganizationNode[]);
};

/* Notice list icon */
function NoticeListIcon() {
  return (
    <div className="w-10 h-10 rounded-xl bg-[#143481] flex items-center justify-center flex-none">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="white" strokeWidth="2" />
        <path d="M7 9h10M7 13h7" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function ExpertView() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Newest');
  const [sortOpen, setSortOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [orgOpen, setOrgOpen] = useState(false);
  const [notices, setNotices] = useState(myNotices);
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [orgNodes, setOrgNodes] = useState<OrganizationNode[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedOrgNodeId, setSelectedOrgNodeId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const [noticesResponse, categoriesResponse, orgNodesResponse] = await Promise.all([
        noticesService.getAll(),
        noticesService.getCategories(),
        organizationService.getAllNodes(),
      ]);
      const transformed = noticesResponse.map(transformNoticeToMyNotice);
      setNotices(transformed);
      setCategories(categoriesResponse);
      setOrgNodes(orgNodesResponse);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const flatOrgNodes = useMemo(() => flattenOrgNodes(orgNodes), [orgNodes]);

  const filtered = notices.filter((n) => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategoryId || n.categoryId === selectedCategoryId;
    const matchesOrg = !selectedOrgNodeId || 
      n.targets?.some(target => target.org_node_id === selectedOrgNodeId) || false;
    return matchesSearch && matchesCategory && matchesOrg;
  });

  return (
    <div className="flex gap-6 h-full min-h-[calc(100vh-330px)]">
      {/* ── LEFT — My Notice panel ── */}
      <div className="flex-1 bg-white border rounded-2xl overflow-hidden flex flex-col">
        {showCreateForm ? (
          /* ── Create form (replaces list) ── */
          <CreateNoticeForm
            onClose={() => setShowCreateForm(false)}
            onSuccess={() => {
              fetchData();
            }}
          />
        ) : (
          <>
            {/* ── Panel header ── */}
            <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex-shrink-0">
              <div className="flex items-center gap-4">
                {/* Icon + title */}
                <NoticeListIcon />
                <h3 className="text-xl font-extrabold text-[#143481] font-title">My Notice</h3>

                {/* Search — grows to fill space */}
                <div className="flex-1 relative">
                  <Search
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Search ..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-4 pr-9 py-2 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* New Notice button — sits BEFORE filter */}
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm flex-none"
                >
                  <Plus size={15} />
                  New Notice
                </button>

                {/* Sort / filter dropdown */}
                <div className="relative flex-none">
                  <button
                    onClick={() => setSortOpen((v) => !v)}
                    className="flex items-center gap-2 px-5 py-2 bg-[#143481] text-white text-sm font-semibold rounded-xl hover:bg-[#1a42a8] transition-colors shadow-sm"
                  >
                    {sort}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => { setSort(opt); setSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${sort === opt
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

                {/* Category filter dropdown */}
                <div className="relative flex-none ml-3">
                  <button
                    onClick={() => setCategoryOpen((v) => !v)}
                    className="flex items-center gap-2 px-5 py-2 bg-[#143481] text-white text-sm font-semibold rounded-xl hover:bg-[#1a42a8] transition-colors shadow-sm"
                  >
                    {selectedCategoryId ? categories.find(c => c.category_id === selectedCategoryId)?.category_name || 'All Categories' : 'All Categories'}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${categoryOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {categoryOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                      <button
                        onClick={() => { setSelectedCategoryId(null); setCategoryOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${!selectedCategoryId
                          ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                          : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        All Categories
                      </button>
                      {categories.map((category) => (
                        <button
                          key={category.category_id}
                          onClick={() => { setSelectedCategoryId(category.category_id); setCategoryOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${selectedCategoryId === category.category_id
                            ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                            : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {category.category_name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Organization filter dropdown */}
                <div className="relative flex-none ml-3">
                  <button
                    onClick={() => setOrgOpen((v) => !v)}
                    className="flex items-center gap-2 px-5 py-2 bg-[#143481] text-white text-sm font-semibold rounded-xl hover:bg-[#1a42a8] transition-colors shadow-sm"
                  >
                    {selectedOrgNodeId ? orgNodes.find(n => n.org_node_id === selectedOrgNodeId)?.node_name || 'All Organizations' : 'All Organizations'}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${orgOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {orgOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                      <button
                        onClick={() => { setSelectedOrgNodeId(null); setOrgOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${!selectedOrgNodeId
                          ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                          : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        All Organizations
                      </button>
                      {flatOrgNodes.map((node) => (
                        <button
                          key={node.org_node_id}
                          onClick={() => { setSelectedOrgNodeId(node.org_node_id); setOrgOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${selectedOrgNodeId === node.org_node_id
                            ? 'bg-[#143481]/10 text-[#143481] font-semibold'
                            : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {node.node_name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Notice list ── */}
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4 flex flex-col gap-4">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-gray-400 gap-2">
                  <Search size={28} className="opacity-40" />
                  <p className="text-sm">No notices found</p>
                </div>
              ) : (
                filtered.map((notice) => (
                  <MyNoticeCard key={notice.id} notice={notice} />
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* ── RIGHT — Active Announcements ── */}
      <ActiveAnnouncementsPanel />
    </div>
  );
}