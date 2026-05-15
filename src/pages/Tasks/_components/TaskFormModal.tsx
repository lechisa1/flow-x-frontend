import React, { useState, useEffect, useRef } from 'react';
import { X, Search, ChevronDown, UserPlus, Calendar } from 'lucide-react';

export interface TaskFormData {
  id?: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  startDate: string;
  dueDate: string;
  description: string;
  status: 'Pending' | 'Completed' | 'Not Started';
}

interface Assignee {
  id: string;
  name: string;
  role: string;
  checked: boolean;
  initials: string;
}

interface TaskFormModalProps {
  /** null = create mode, task object = edit mode */
  task: TaskFormData | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TaskFormData) => void;
}

const defaultAssignees: Assignee[] = [
  { id: '1', name: 'Girma Tefera', role: 'Expert', checked: true, initials: 'GT' },
  { id: '2', name: 'Ashenafi Lechessa', role: 'Director', checked: true, initials: 'AL' },
  { id: '3', name: 'Kena Bekalu', role: 'Expert', checked: false, initials: 'KB' },
  { id: '4', name: 'Solomon Daba', role: 'Expert', checked: false, initials: 'SD' },
  { id: '5', name: 'Lalem Shekur', role: 'Expert', checked: false, initials: 'LS' },
];

const avatarBg: Record<string, string> = {
  '1': '#6B7280',
  '2': '#F59E0B',
  '3': '#EC4899',
  '4': '#8B5CF6',
  '5': '#14B8A6',
};

const TODAY = new Date().toISOString().split('T')[0];

export default function TaskFormModal({ task, isOpen, onClose, onSave }: TaskFormModalProps) {
  const isEditMode = task !== null;

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [status, setStatus] = useState<'Pending' | 'Completed' | 'Not Started'>('Not Started');
  const [startDate, setStartDate] = useState('02/24/2024');
  const [dueDate, setDueDate] = useState('06/30/2026');
  const [description, setDescription] = useState('');
  const [assigneeSearch, setAssigneeSearch] = useState('');
  const [assignees, setAssignees] = useState<Assignee[]>(defaultAssignees);
  const [fileName, setFileName] = useState('No File Chosen');
  const fileRef = useRef<HTMLInputElement>(null);

  // Sync form when task changes (edit mode)
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setPriority(task.priority);
      setStatus(task.status ?? 'Not Started');
      setStartDate(task.startDate || '02/24/2024');
      setDueDate(task.dueDate || '06/30/2026');
      setDescription(task.description || '');
    } else {
      setTitle('');
      setPriority('Medium');
      setStatus('Not Started');
      setStartDate('02/24/2024');
      setDueDate('06/30/2026');
      setDescription('');
      setAssignees(defaultAssignees);
      setFileName('No File Chosen');
    }
  }, [task, isOpen]);

  if (!isOpen) return null;

  const filtered = assignees.filter((a) =>
    a.name.toLowerCase().includes(assigneeSearch.toLowerCase())
  );
  const checked = assignees.filter((a) => a.checked);

  const toggleAssignee = (id: string) =>
    setAssignees((prev) => prev.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a)));

  const removeAssignee = (id: string) =>
    setAssignees((prev) => prev.map((a) => (a.id === id ? { ...a, checked: false } : a)));

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      id: task?.id,
      title: title.trim(),
      priority,
      startDate,
      dueDate,
      description,
      status,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(100,116,139,0.55)', backdropFilter: 'blur(2px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-[600px] shadow-2xl flex flex-col"
        style={{ maxHeight: '94vh' }}
      >
        {/* ── Header ── */}
        <div className="flex items-start justify-between px-7 py-5 bg-[#143481] rounded-t-2xl flex-none">
          <div>
            <h2 className="text-[17px] font-bold text-white leading-tight">
              {isEditMode ? 'Task Detail' : 'Create New Task'}
            </h2>
            <p className="text-[12px] text-blue-200 mt-0.5">
              {isEditMode
                ? 'Collaborate, assign multiple people, and track conversations'
                : 'Assign User to Expert'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors hover:bg-white/10 rounded-full p-1 mt-0.5 flex-none"
          >
            <div className="w-6 h-6 rounded-full border-2 border-white/70 flex items-center justify-center">
              <X size={13} strokeWidth={2.5} />
            </div>
          </button>
        </div>

        {/* ── Scrollable Body ── */}
        <div className="overflow-y-auto flex-1 px-7 py-6 space-y-5">

          {/* Row 1: Task Name + Priority (+ Status in edit mode) */}
          <div className={`grid gap-4 ${isEditMode ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <div>
              <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">
                Task Name<span className="text-[#143481]">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Task Name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#143481]/30"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">
                Priority<span className="text-[#143481]">*</span>
              </label>
              <div className="relative">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                  className="w-full appearance-none px-4 pr-9 py-2.5 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#143481]/30 cursor-pointer"
                >
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Low">Low</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Status — edit mode only */}
            {isEditMode && (
              <div>
                <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Pending' | 'Completed' | 'Not Started')}
                    className="w-full appearance-none px-4 pr-9 py-2.5 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#143481]/30 cursor-pointer"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            )}
          </div>

          {/* Row 2: Start Date + Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">Start Date</label>
              <div className="relative">
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  placeholder="MM/DD/YYYY"
                  className="w-full px-4 pr-10 py-2.5 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/30"
                />
                <Calendar size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">Due Date</label>
              <div className="relative">
                <input
                  type="text"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  placeholder="MM/DD/YYYY"
                  className="w-full px-4 pr-10 py-2.5 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/30"
                />
                <Calendar size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[13px] font-semibold text-gray-500 mb-1.5">Description</label>
            <textarea
              placeholder="Task description Here"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-[#F1F5F9] border-none rounded-lg text-[13px] text-gray-700 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#143481]/30"
            />
          </div>

          {/* ── Assignee Section ── */}
          <div
            className="rounded-xl p-4"
            style={{ background: '#F1F5F9', border: '1px solid #E2E8F0' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-bold text-[#1E293B]">Assignee</span>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={assigneeSearch}
                    onChange={(e) => setAssigneeSearch(e.target.value)}
                    className="pl-7 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-600 placeholder-gray-400 focus:outline-none w-28"
                  />
                </div>
                <button className="flex items-center gap-1.5 bg-[#143481] text-white text-[12px] font-semibold px-3 py-1.5 rounded-lg">
                  Department
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
              {filtered.map((assignee) => (
                <label
                  key={assignee.id}
                  className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors select-none"
                >
                  <div
                    onClick={() => toggleAssignee(assignee.id)}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-none transition-all ${assignee.checked
                        ? 'bg-[#143481] border-[#143481]'
                        : 'bg-white border-gray-300 hover:border-[#143481]/50'
                      }`}
                  >
                    {assignee.checked && (
                      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                        <path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

          {/* Selected Avatars */}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              {checked.map((a) => (
                <div key={a.id} className="relative w-16 h-16 flex-none">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${avatarBg[a.id]}cc, ${avatarBg[a.id]})` }}
                  >
                    {a.initials}
                  </div>
                  <button
                    onClick={() => removeAssignee(a.id)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#EF4444] text-white rounded-full flex items-center justify-center hover:bg-red-600 shadow"
                  >
                    <X size={10} strokeWidth={3} />
                  </button>
                </div>
              ))}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center flex-none cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: '#143481' }}
                title="Add assignee"
              >
                <UserPlus size={22} className="text-white" />
              </div>
            </div>
            {checked.length > 0 && (
              <p className="text-[12px] text-gray-500 font-medium mt-2 ml-0.5">
                {String(checked.length).padStart(2, '0')} Users
              </p>
            )}
          </div>

          {/* Upload File */}
          <div>
            <label className="block text-[13px] font-semibold text-gray-500 mb-2">
              Upload file <span className="font-normal">(simulated)</span>
            </label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => fileRef.current?.click()}
                className="px-4 py-2.5 bg-gray-100 border-r border-gray-200 text-[13px] font-semibold text-gray-700 hover:bg-gray-200 transition-colors flex-none"
              >
                Choose File
              </button>
              <span className="px-4 text-[13px] text-gray-400 truncate">{fileName}</span>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? 'No File Chosen')}
              />
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex justify-end gap-3 px-7 py-4 border-t border-gray-100 flex-none bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-200 text-gray-600 rounded-lg text-[13px] font-semibold hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-7 py-2.5 bg-[#143481] text-white rounded-lg text-[13px] font-bold hover:bg-[#1a42a8] transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isEditMode ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
