import React from "react";
import { Search, ChevronDown, Lightbulb } from "lucide-react";
import { Expert } from "./ManagerView"; // Clean structural reuse

interface ManagerSidebarProps {
  experts: Expert[];
  selectedExpert: Expert | null;
  sidebarSearch: string;
  sidebarFilter: string;
  onExpertClick: (expert: Expert) => void;
  onSidebarSearchChange: (value: string) => void;
  onSidebarFilterChange: (value: string) => void;
}

// Deterministic array to handle unlimited dynamic profiles safely
const GRADIENT_THEMES = [
  "from-amber-400 to-orange-500",
  "from-teal-400 to-cyan-600",
  "from-purple-500 to-indigo-600",
  "from-rose-400 to-red-600",
  "from-emerald-400 to-teal-600",
  "from-blue-400 to-indigo-500",
];

export default function ManagerSidebar({
  experts,
  selectedExpert,
  sidebarSearch,
  sidebarFilter,
  onExpertClick,
  onSidebarSearchChange,
  onSidebarFilterChange,
}: ManagerSidebarProps) {
  // Real Data Filter: Handles both the free-text search string AND dropdown structural definitions
  const filteredExperts = experts.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      e.department.toLowerCase().includes(sidebarSearch.toLowerCase());
    const matchesFilter =
      sidebarFilter === "All" ||
      e.role.toLowerCase() === sidebarFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  // Generates a stable, consistent avatar color using the ID's string code hashes
  const getAvatarGradient = (id: string) => {
    const stringId = String(id);
    let hash = 0;
    for (let i = 0; i < stringId.length; i++) {
      hash = stringId.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % GRADIENT_THEMES.length;
    return `bg-gradient-to-br ${GRADIENT_THEMES[index]}`;
  };

  return (
    <div className="flex-none w-[358px] bg-white border flex flex-col rounded-2xl overflow-hidden">
      {/* Sidebar header */}
      <div className="px-5 pt-6 pb-4">
        <h2 className="text-2xl font-title font-semibold text-[#143481] leading-tight mb-4">
          Available Experts
        </h2>

        {/* Search + filter row */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search experts or dept..."
              value={sidebarSearch}
              onChange={(e) => onSidebarSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-[7px] rounded-lg border border-[#dde5f7] bg-white text-xs text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#143481]/30"
            />
          </div>
          <div className="relative">
            <select
              value={sidebarFilter}
              onChange={(e) => onSidebarFilterChange(e.target.value)}
              className="appearance-none pl-3 pr-7 py-[7px] bg-[#143481] text-white text-xs font-semibold rounded-lg focus:outline-none cursor-pointer"
            >
              <option value="All">All Roles</option>
              <option value="Expert">Expert</option>
              <option value="Manager">Manager</option>
            </select>
            <ChevronDown
              size={12}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Expert list viewport */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-3">
        {filteredExperts.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-400 font-medium">
            No experts match criteria.
          </div>
        ) : (
          filteredExperts.map((expert) => {
            const isSelected = selectedExpert?.id === expert.id;
            return (
              <button
                key={expert.id}
                type="button"
                onClick={() => onExpertClick(expert)}
                className={`w-full text-left border rounded-xl px-3 py-3 flex items-center gap-3 transition-all duration-200 group ${
                  isSelected
                    ? "bg-white border-2 border-[#143481] shadow-xl"
                    : "bg-white hover:border-[#143481]/20 hover:bg-white hover:shadow-sm drop-shadow-md"
                }`}
              >
                {/* Dynamic Avatar Container */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-none shadow-sm ${getAvatarGradient(expert.id)}`}
                >
                  {expert.avatar}
                </div>

                {/* Info Container */}
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[#143481] text-[13px] leading-tight truncate">
                    {expert.name}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 truncate">
                    <span className="text-[11px] font-bold text-[#143481] bg-[#EEF2FF] px-1.5 py-0.5 rounded uppercase text-center tracking-wide">
                      {expert.role}
                    </span>
                    <span className="text-sm text-gray-600 truncate">
                      • {expert.department}
                    </span>
                  </div>
                </div>

                {/* Reactive Task Count Badges */}
                <div className="flex items-center gap-1 text-gray-400 flex-none bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                  <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
                    <rect
                      x="2"
                      y="3"
                      width="16"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M6 8h8M6 12h5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-[12px] font-semibold text-gray-500">
                    {expert.tasksCompleted}/{expert.totalTasks}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Bottom context hint card */}
      <div className="m-3 rounded-xl bg-[#143481] px-4 py-4 flex gap-3 items-start">
        <div className="flex-none mt-0.5">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Lightbulb size={18} className="text-yellow-200" />
          </div>
        </div>
        <p className="text-white text-[12px] leading-relaxed font-normal">
          Click an expert to see their tasks &amp; assign new work.
        </p>
      </div>
    </div>
  );
}

