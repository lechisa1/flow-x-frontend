import React, { useState } from 'react';
import { Eye, Edit, Trash2, Flag, ChevronLeft, ChevronRight } from 'lucide-react';
import TaskDetailModal from './TaskDetailModal';
import TaskFormModal, { TaskFormData } from './TaskFormModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
}

interface TaskTableProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
  currentPage: number;
  totalPages: number;
  totalTasks: number;
  tasksPerPage: number;
  onPageChange: (page: number) => void;
}

export default function TaskTable({
  tasks: initialTasks,
  onTaskClick,
  currentPage,
  totalPages,
  totalTasks,
  tasksPerPage,
  onPageChange,
}: TaskTableProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [viewTask, setViewTask] = useState<Task | null>(null);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [deleteTask, setDeleteTask] = useState<Task | null>(null);
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());

  // Keep local tasks in sync if parent passes updated list
  React.useEffect(() => { setTasks(initialTasks); }, [initialTasks]);

  const toggleFlag = (id: string) =>
    setFlaggedIds((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const handleDelete = () => {
    if (!deleteTask) return;
    setTasks((prev) => prev.filter((t) => t.id !== deleteTask.id));
    setDeleteTask(null);
  };

  const handleSave = (data: TaskFormData) => {
    if (data.id) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === data.id
            ? { ...t, title: data.title, priority: data.priority, dueDate: data.dueDate, description: data.description, status: data.status }
            : t
        )
      );
    } else {
      const newTask: Task = {
        id: String(Date.now()),
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        status: 'Not Started',
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':   return 'bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]';
      case 'Medium': return 'bg-[#FFFBEB] text-[#F59E0B] border border-[#FDE68A]';
      case 'Low':    return 'bg-[#EFF6FF] text-[#3B82F6] border border-[#BFDBFE]';
      default:       return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':     return 'bg-[#FFFBEB] text-[#F59E0B]';
      case 'Completed':   return 'bg-[#F0FDF4] text-[#22C55E]';
      case 'Not Started': return 'bg-[#F1F5F9] text-[#64748B]';
      default:            return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <>
      <div className="">
        {/* Table Header */}
        <div className="grid grid-cols-[2fr_1fr_1.5fr_1.5fr_auto] gap-4 px-8 py-4 bg-[#143481] rounded-xl text-white font-semibold text-sm">
          <div>Task</div>
          <div className="text-center">Priority</div>
          <div className="text-center">Due date</div>
          <div className="text-center">Status</div>
          <div className="text-right">Action</div>
        </div>

        {/* Table Rows */}
        <div className="space-y-3 pt-4">
          {tasks.length === 0 ? (
            <div className="text-center  py-16 text-gray-400 text-sm">No tasks found.</div>
          ) : (
            tasks.map((task) => {
              const isFlagged = flaggedIds.has(task.id);
              return (
                <div
                  key={task.id}
                  className={`grid grid-cols-[2fr_1fr_1.5fr_1.5fr_auto] gap-4 px-8 py-5 bg-white rounded-xl transition-all items-center ${
                    isFlagged
                      ? 'border-2 border-[#143481]/40 shadow-xl'
                      : 'border  hover:border-blue-100 drop-shadow-md hover:shadow-md'
                  }`}
                >
                  {/* Task info */}
                  <div>
                    <div className="font-title font-semibold text-[#143481] text-xl">{task.title}</div>
                    <div className="text-md text-gray-600 mt-1 line-clamp-2">{task.description}</div>
                  </div>

                  {/* Priority */}
                  <div className="flex justify-center">
                    <span className={`px-5 py-1 rounded-full text-xs font-bold min-w-[80px] text-center ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>

                  {/* Due date */}
                  <div className="text-center font-semibold text-gray-700 text-sm">{task.dueDate}</div>

                  {/* Status */}
                  <div className="flex justify-center">
                    <span className={`px-5 py-1 rounded-full text-xs font-bold min-w-[100px] text-center ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end items-center gap-1">
                    <button onClick={() => { setViewTask(task); onTaskClick?.(task); }} className="p-1.5 rounded-lg text-[#143481] hover:bg-blue-50 transition-colors" title="View">
                      <Eye size={16} />
                    </button>
                    <button onClick={() => setEditTask(task)} className="p-1.5 rounded-lg text-orange-400 hover:bg-orange-50 transition-colors" title="Edit">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => setDeleteTask(task)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                    <button onClick={() => toggleFlag(task.id)} className={`p-1.5 rounded-lg transition-colors ${isFlagged ? 'text-[#143481]' : 'text-gray-300 hover:text-[#143481]/50'}`} title="Flag">
                      <Flag size={16} fill={isFlagged ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-between items-center px-2">
          <div className="text-sm text-gray-400 font-medium">
            Showing {Math.min((currentPage - 1) * tasksPerPage + 1, totalTasks)} to{' '}
            {Math.min(currentPage * tasksPerPage, totalTasks)} of {totalTasks} tasks
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="flex items-center gap-1 px-4 py-2 text-sm font-bold text-gray-500 hover:text-[#143481] disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft size={18} /> Back
            </button>
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button key={i + 1} onClick={() => onPageChange(i + 1)}
                  className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${currentPage === i + 1 ? 'bg-[#143481] text-white shadow-lg scale-105' : 'text-gray-500 hover:bg-gray-100'}`}>
                  {i + 1}
                </button>
              ))}
            </div>
            <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="flex items-center gap-1 px-4 py-2 text-sm font-bold text-gray-500 hover:text-[#143481] disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <TaskDetailModal
        task={viewTask}
        onClose={() => setViewTask(null)}
        onEdit={(t) => { setViewTask(null); setEditTask(t as unknown as Task); }}
      />
      <TaskFormModal
        isOpen={editTask !== null}
        task={editTask ? { id: editTask.id, title: editTask.title, priority: editTask.priority, startDate: '02/24/2024', dueDate: editTask.dueDate, description: editTask.description, status: editTask.status } : null}
        onClose={() => setEditTask(null)}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        isOpen={deleteTask !== null}
        taskTitle={deleteTask?.title ?? ''}
        onCancel={() => setDeleteTask(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}
