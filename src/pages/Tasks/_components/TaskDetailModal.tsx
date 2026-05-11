import React, { useState } from 'react';
import { X, Calendar, User, Search, ChevronDown, UserPlus } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
}

interface TaskDetailModalProps {
  task: Task | null;
  onClose: () => void;
  onEdit: (task: Task) => void;
}

interface Assignee {
  id: string;
  name: string;
  role: string;
  checked: boolean;
  avatarColor: string;
  initials: string;
}

const defaultAssignees: Assignee[] = [
  { id: '1', name: 'Girma Tefera',    role: 'Expert',   checked: true,  avatarColor: '#6B7280', initials: 'GT' },
  { id: '2', name: 'Ashenafi Lechessa', role: 'Director', checked: true,  avatarColor: '#F59E0B', initials: 'AL' },
  { id: '3', name: 'Kena Bekalu',     role: 'Expert',   checked: false, avatarColor: '#EC4899', initials: 'KB' },
  { id: '4', name: 'Solomon Daba',    role: 'Expert',   checked: false, avatarColor: '#8B5CF6', initials: 'SD' },
  { id: '5', name: 'Lalem Shekur',   role: 'Expert',   checked: false, avatarColor: '#14B8A6', initials: 'LS' },
];

const avatarBgColors: Record<string, string> = {
  '1': '#6B7280',
  '2': '#F59E0B',
  '3': '#EC4899',
  '4': '#8B5CF6',
  '5': '#14B8A6',
};

export default function TaskDetailModal({ task, onClose, onEdit }: TaskDetailModalProps) {
  const [assignees, setAssignees] = useState<Assignee[]>(defaultAssignees);
  const [assigneeSearch, setAssigneeSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [statusOpen, setStatusOpen] = useState(false);

  if (!task) return null;

  // Sync selected status with task on open
  const currentStatus = selectedStatus || task.status;

  const checkedAssignees = assignees.filter((a) => a.checked);

  const toggleAssignee = (id: string) => {
    setAssignees((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a))
    );
  };

  const removeAssignee = (id: string) => {
    setAssignees((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: false } : a))
    );
  };

  const filteredAssignees = assignees.filter((a) =>
    a.name.toLowerCase().includes(assigneeSearch.toLowerCase())
  );

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High':   return { bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]' };
      case 'Medium': return { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]' };
      case 'Low':    return { bg: 'bg-[#EFF6FF]', text: 'text-[#3B82F6]' };
      default:       return { bg: 'bg-gray-100',  text: 'text-gray-600'  };
    }
  };

  const priority = getPriorityStyle(task.priority);

  const statusOptions = ['Pending', 'In Progress', 'Completed', 'Not Started'];
  const statusLabel =
    currentStatus === 'Pending'     ? 'In Progress'  :
    currentStatus === 'Completed'   ? 'Completed'    :
    currentStatus === 'Not Started' ? 'Not Started'  : currentStatus;

  // Format date nicely
  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(100,116,139,0.55)', backdropFilter: 'blur(2px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-[540px] overflow-hidden shadow-2xl"
        style={{ maxHeight: '92vh', overflowY: 'auto' }}
      >
        {/* ── Modal Header ── */}
        <div className="flex items-center justify-between px-7 py-4 bg-[#143481]">
          <h2 className="text-[17px] font-bold text-white tracking-wide">Task Detail</h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors hover:bg-white/10 rounded-full p-1"
          >
            <X size={22} />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="px-7 py-5 space-y-4">

          {/* Row 1: Task Name | Project | Due Date */}
          <div className="grid grid-cols-3 gap-3">
            <InfoCard label="Task Name:">
              <p className="text-[13px] text-gray-500 leading-snug">{task.title}</p>
            </InfoCard>
            <InfoCard label="Project:">
              <p className="text-[13px] text-gray-500 leading-snug">EIC Project Phase II</p>
            </InfoCard>
            <InfoCard
              label={
                <span className="flex items-center gap-1.5">
                  <span role="img" aria-label="calendar">📅</span>
                  Due Date:
                </span>
              }
            >
              <p className="text-[13px] text-gray-500">{formatDate(task.dueDate)}</p>
            </InfoCard>
          </div>

          {/* Row 2: Priority | Assigned By */}
          <div className="grid grid-cols-2 gap-3">
            <InfoCard label="Priority:">
              <span
                className={`inline-block px-4 py-1 rounded-md text-[13px] font-semibold mt-0.5 ${priority.bg} ${priority.text}`}
              >
                {task.priority}
              </span>
            </InfoCard>
            <InfoCard
              label={
                <span className="flex items-center gap-1.5">
                  <User size={14} className="text-[#143481]" />
                  Assigned By:
                </span>
              }
            >
              <p className="text-[13px] text-gray-500 leading-snug">
                Project Manager – Selomon Abebe
              </p>
            </InfoCard>
          </div>

          {/* Row 3: Task Description */}
          <InfoCard label="Task Description:">
            <p className="text-[13px] text-gray-500 leading-relaxed">{task.description}</p>
          </InfoCard>

          {/* ── Assignee Section ── */}
          <div
            className="rounded-xl p-4"
            style={{ background: '#F1F5F9', border: '1px solid #E2E8F0' }}
          >
            {/* Assignee header */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-bold text-[#1E293B]">Assignee</span>
              <div className="flex items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={assigneeSearch}
                    onChange={(e) => setAssigneeSearch(e.target.value)}
                    className="pl-7 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 w-36"
                  />
                </div>
                {/* Department dropdown */}
                <button className="flex items-center gap-1.5 bg-[#143481] text-white text-[12px] font-semibold px-3 py-1.5 rounded-lg">
                  Department
                  <ChevronDown size={13} />
                </button>
              </div>
            </div>

            {/* Assignee list */}
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
              {filteredAssignees.map((assignee) => (
                <label
                  key={assignee.id}
                  className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors select-none"
                >
                  {/* Custom checkbox */}
                  <div
                    onClick={() => toggleAssignee(assignee.id)}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-none transition-all ${
                      assignee.checked
                        ? 'bg-[#143481] border-[#143481]'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {assignee.checked && (
                      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                        <path
                          d="M1 4L4 7.5L10 1"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-[13px] text-gray-700">
                    <span className="font-semibold">{assignee.name}</span>
                    <span className="text-gray-400 font-normal"> ({assignee.role})</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* ── Selected Assignee Avatars ── */}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              {checkedAssignees.map((a) => (
                <div key={a.id} className="relative w-16 h-16 flex-none">
                  {/* Avatar */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${avatarBgColors[a.id]}cc, ${avatarBgColors[a.id]})` }}
                  >
                    {a.initials}
                  </div>
                  {/* Remove button */}
                  <button
                    onClick={() => removeAssignee(a.id)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#EF4444] text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow"
                  >
                    <X size={10} strokeWidth={3} />
                  </button>
                </div>
              ))}

              {/* Add more button */}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center flex-none cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: '#143481' }}
                title="Add assignee"
              >
                <UserPlus size={24} className="text-white" />
              </div>
            </div>

            {/* User count */}
            {checkedAssignees.length > 0 && (
              <p className="text-[12px] text-gray-500 font-medium mt-2 ml-1">
                {String(checkedAssignees.length).padStart(2, '0')} Users
              </p>
            )}
          </div>

          {/* ── Update Status ── */}
          <div className="pb-1">
            <p className="text-[14px] font-bold text-[#143481] mb-2">Update status:</p>
            <div className="flex items-center gap-3">
              {/* Status dropdown */}
              <div className="relative">
                <button
                  onClick={() => setStatusOpen((o) => !o)}
                  className="flex items-center gap-8 pl-4 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-[13px] font-semibold text-gray-700 hover:border-[#143481] transition-colors min-w-[150px] justify-between"
                >
                  <span>{statusLabel}</span>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${statusOpen ? 'rotate-180' : ''}`} />
                </button>
                {statusOpen && (
                  <div className="absolute left-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                    {statusOptions.map((s) => (
                      <button
                        key={s}
                        onClick={() => { setSelectedStatus(s); setStatusOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-[13px] hover:bg-slate-50 transition-colors ${
                          statusLabel === s ? 'font-bold text-[#143481]' : 'text-gray-600'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Update button */}
              <button
                onClick={() => onEdit(task)}
                className="px-8 py-2.5 bg-[#143481] text-white rounded-lg text-[13px] font-bold hover:bg-[#1a42a8] active:scale-95 transition-all shadow-sm"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Reusable InfoCard ── */
function InfoCard({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm">
      <div className="text-[13px] font-bold text-[#143481] mb-1.5 flex items-center gap-1">
        {label}
      </div>
      {children}
    </div>
  );
}
