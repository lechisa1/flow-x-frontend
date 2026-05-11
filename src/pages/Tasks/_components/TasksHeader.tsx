import React from 'react';
import { Search, Plus } from 'lucide-react';

interface TasksHeaderProps {
  searchTerm: string;
  statusFilter: string;
  viewMode: 'expert' | 'manager';
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onViewModeChange: (mode: 'expert' | 'manager') => void;
  onNewTask: () => void;
}

export default function TasksHeader({
  searchTerm,
  statusFilter,
  viewMode,
  onSearchChange,
  onStatusFilterChange,
  onViewModeChange,
  onNewTask,
}: TasksHeaderProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onStatusFilterChange(e.target.value);
  };

  return (
    <div className="flex justify-between items-center mb-10">
      <h1 className="text-3xl font-bold text-[#143481]">My Tasks</h1>

      <div className="flex items-center gap-3">
        {viewMode === 'expert' && (
          <>
            {/* Search */}
            <div className="relative w-60">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search ..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-4 pr-9 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-sm"
              />
            </div>

            {/* Status filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={handleStatusChange}
                className="pl-4 pr-9 py-2 bg-[#143481] text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium appearance-none cursor-pointer"
                style={{
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  backgroundSize: '10px 10px',
                }}
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Not Started">Not Started</option>
              </select>
            </div>

            {/* New Task button */}
            <button
              onClick={onNewTask}
              className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm"
            >
              <Plus size={16} /> New Task
            </button>
          </>
        )}

        <div
          className="flex items-center rounded-xl p-1 gap-1"
          style={{ background: 'rgba(20,52,129,0.08)', border: '1px solid rgba(20,52,129,0.12)' }}
        >
          {(['expert', 'manager'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => onViewModeChange(mode)}
              className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                viewMode === mode ? 'bg-[#143481] text-white shadow-md' : 'text-[#143481] hover:bg-white/60'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
