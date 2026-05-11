import React from 'react';
import { Search, ChevronDown, Eye, Edit, Trash2, Flag, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface ExpertTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
  assignedExpert: string;
}

interface Expert {
  id: string;
  name: string;
  avatar: string;
}

interface ManagerTasksTableProps {
  tasks: ExpertTask[];
  selectedExpert: Expert | null;
  taskSearch: string;
  taskStatusFilter: string;
  currentPage: number;
  totalPages: number;
  tasksPerPage: number;
  flaggedIds: Set<string>;
  onTaskSearchChange: (value: string) => void;
  onTaskStatusFilterChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onTaskView: (task: ExpertTask) => void;
  onTaskEdit: (task: ExpertTask) => void;
  onTaskDelete: (task: ExpertTask) => void;
  onToggleFlag: (id: string) => void;
  onNewTask: () => void;
}

const avatarColors: Record<string, string> = {
  '1': 'bg-gradient-to-br from-amber-400 to-orange-500',
  '2': 'bg-gradient-to-br from-teal-400 to-cyan-600',
  '3': 'bg-gradient-to-br from-purple-500 to-indigo-600',
};

export default function ManagerTasksTable({
  tasks,
  selectedExpert,
  taskSearch,
  taskStatusFilter,
  currentPage,
  totalPages,
  tasksPerPage,
  flaggedIds,
  onTaskSearchChange,
  onTaskStatusFilterChange,
  onPageChange,
  onTaskView,
  onTaskEdit,
  onTaskDelete,
  onToggleFlag,
  onNewTask,
}: ManagerTasksTableProps) {
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High':
        return { bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]', border: 'border-[#FECACA]' };
      case 'Medium':
        return { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]', border: 'border-[#FDE68A]' };
      case 'Low':
        return { bg: 'bg-[#EFF6FF]', text: 'text-[#3B82F6]', border: 'border-[#BFDBFE]' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' };
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Pending':
        return { text: 'text-[#F59E0B]', bg: 'bg-[#FFFBEB]' };
      case 'Completed':
        return { text: 'text-[#22C55E]', bg: 'bg-[#F0FDF4]' };
      case 'Not Started':
        return { text: 'text-[#64748B]', bg: 'bg-[#F1F5F9]' };
      default:
        return { text: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  const paginatedTasks = tasks.slice((currentPage - 1) * tasksPerPage, currentPage * tasksPerPage);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex-1">
      {/* Tasks header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
        <h3 className="text-xl font-extrabold text-[#143481]">Tasks</h3>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search..."
              value={taskSearch}
              onChange={(e) => onTaskSearchChange(e.target.value)}
              className="pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#143481]/30 w-44"
            />
          </div>
          {/* Status filter */}
          <div className="relative">
            <select
              value={taskStatusFilter}
              onChange={(e) => onTaskStatusFilterChange(e.target.value)}
              className="appearance-none pl-4 pr-8 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#143481]/30 bg-white cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Not Started">Not Started</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          {/* New task button */}
          <button
            onClick={onNewTask}
            className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm"
          >
            <Plus size={16} />
            New Task
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="px-6 pt-4 pb-2 max-h-[calc(100vh-620px)] overflow-y-auto">
        {/* Table header */}
        <div
          className={`grid gap-4 px-5 py-3 rounded-xl text-white text-sm font-semibold mb-3 ${
            selectedExpert
              ? 'grid-cols-[2.2fr_0.9fr_1.2fr_1.1fr_1.4fr_0.6fr]'
              : 'grid-cols-[2.2fr_0.9fr_1.2fr_1.1fr_0.6fr]'
          }`}
          style={{ background: '#143481' }}
        >
          <div>Task</div>
          <div className="text-center">Priority</div>
          <div className="text-center">Due date</div>
          <div className="text-center">Status</div>
          {selectedExpert && <div className="text-center">Assigned Expert</div>}
          <div className="text-right">Action</div>
        </div>

        {/* Table rows */}
        <div className="space-y-2">
          {paginatedTasks.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No tasks found.
            </div>
          ) : (
            paginatedTasks.map((task) => {
              const priority = getPriorityStyle(task.priority);
              const statusStyle = getStatusStyle(task.status);
              return (
                <div
                  key={task.id}
                  className={`grid gap-4 px-5 py-4 rounded-xl transition-all items-center bg-white ${
                    selectedExpert
                      ? 'grid-cols-[2.2fr_0.9fr_1.2fr_1.1fr_1.4fr_0.6fr]'
                      : 'grid-cols-[2.2fr_0.9fr_1.2fr_1.1fr_0.6fr]'
                  } ${flaggedIds.has(task.id)
                      ? 'border-2 border-[#143481]/40 shadow-sm'
                      : 'border drop-shadow-sm hover:drop-shadow-lg'
                  }`}
                >
                  {/* Task title + desc */}
                  <div>
                    <div className="text-[#143481] font-bold text-md leading-snug">
                      {task.title}
                    </div>
                    <div className="text-[13px] mt-0.5 leading-snug">
                      {task.description}
                    </div>
                  </div>

                  {/* Priority */}
                  <div className="flex justify-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold border ${priority.bg} ${priority.text} ${priority.border} min-w-[60px] text-center`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  {/* Due date */}
                  <div className="text-center text-[13px] font-semibold text-gray-700">
                    {task.dueDate}
                  </div>

                  {/* Status */}
                  <div className="flex justify-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${statusStyle.bg} ${statusStyle.text} min-w-[80px] text-center`}
                    >
                      {task.status}
                    </span>
                  </div>

                  {/* Assigned Expert (only when expert selected) */}
                  {selectedExpert && (
                    <div className="text-center text-[13px] font-semibold text-gray-700">
                      {task.assignedExpert}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-end items-center gap-1">
                    <button onClick={() => onTaskView(task)} className="p-1.5 rounded-lg text-[#143481] hover:bg-blue-50 transition-colors" title="View">
                      <Eye size={15} />
                    </button>
                    <button onClick={() => onTaskEdit(task)} className="p-1.5 rounded-lg text-orange-400 hover:bg-orange-50 transition-colors" title="Edit">
                      <Edit size={15} />
                    </button>
                    <button onClick={() => onTaskDelete(task)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors" title="Delete">
                      <Trash2 size={15} />
                    </button>
                    <button onClick={() => onToggleFlag(task.id)} className={`p-1.5 rounded-lg transition-colors ${flaggedIds.has(task.id) ? 'text-[#143481]' : 'text-gray-300 hover:text-[#143481]/50'}`} title="Flag">
                      <Flag size={15} fill={flaggedIds.has(task.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-1.5 px-6 py-4">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-[#143481] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
          Back
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => onPageChange(i + 1)}
            className={`w-8 h-8 rounded-lg text-sm font-bold transition-all ${
              currentPage === i + 1
                ? 'bg-[#143481] text-white shadow'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-[#143481] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
