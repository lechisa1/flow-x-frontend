import React, { useState } from 'react';
import { X, User, Search, ChevronDown, UserPlus } from 'lucide-react';
import { Task } from '../../../api/types/task.types';

interface TaskDetailModalProps {
  task: Task | null;
  onClose: () => void;
  onEdit: (task: Task) => void;
}

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

const avatarColors = ['#6366F1', '#8B5CF6', '#EC4899', '#EF4444', '#F59E0B', '#10B981', '#06B6D4', '#3B82F6'];
const getColorForUser = (userId: string) => {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
};

export default function TaskDetailModal({ task, onClose, onEdit }: TaskDetailModalProps) {
  const [assigneeSearch, setAssigneeSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [statusOpen, setStatusOpen] = useState(false);

  if (!task) return null;

  const currentStatus = selectedStatus || task.status;
  const priorityStyle = {
    high:   { bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]' },
    medium: { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]' },
    low:    { bg: 'bg-[#EFF6FF]', text: 'text-[#3B82F6]' },
  }[task.priority?.toLowerCase() || 'medium'] || { bg: 'bg-gray-100', text: 'text-gray-600' };

  const displayPriority = (p: string) => p.charAt(0).toUpperCase() + p.slice(1);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const statusOptions = ['pending', 'in_progress', 'completed'];
  const displayStatus = (s: string) => s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const filteredAssignees = task.assignments?.filter(a =>
    a.user.full_name.toLowerCase().includes(assigneeSearch.toLowerCase())
  ) || [];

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
               <p className="text-[13px] text-gray-500 leading-snug">
                 {task.is_cross_node
                   ? `${task.source_node?.node_name || '—'} → ${task.target_node?.node_name || '—'}`
                   : '—'}
               </p>
             </InfoCard>
           </div>

           {/* Row 2: Priority | Assigned By */}
           <div className="grid grid-cols-2 gap-3">
             <InfoCard label="Priority:">
               <span
                 className={`inline-block px-4 py-1 rounded-md text-[13px] font-semibold mt-0.5 ${priorityStyle.bg} ${priorityStyle.text}`}
               >
                 {displayPriority(task.priority || '')}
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
                 {task.assigned_by?.full_name || '—'}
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
                 <div
                   key={assignee.assignment_id}
                   className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors select-none"
                 >
                   {/* Custom checkbox - read-only display */}
                   <div
                     className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-none transition-all ${
                       assignee.assignment_status === 'assigned'
                         ? 'bg-[#143481] border-[#143481]'
                         : 'bg-white border-gray-300'
                     }`}
                   >
                     {assignee.assignment_status === 'assigned' && (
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
                     <span className="font-semibold">{assignee.user.full_name}</span>
                     <span className="text-gray-400 font-normal"> ({assignee.user.email})</span>
                   </span>
                 </div>
               ))}
             </div>
           </div>

           {/* ── Selected Assignee Avatars ── */}
           <div>
             <div className="flex items-center gap-2 flex-wrap">
               {task.assignments?.map((a) => {
                 const initials = getInitials(a.user.full_name);
                 const bgColor = getColorForUser(a.user.user_id);
                 return (
                   <div key={a.assignment_id} className="relative w-16 h-16 flex-none">
                     {/* Avatar */}
                     <div
                       className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm"
                       style={{ background: bgColor }}
                     >
                       {initials}
                     </div>
                   </div>
                 );
               })}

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
             {task.assignments && task.assignments.length > 0 && (
               <p className="text-[12px] text-gray-500 font-medium mt-2 ml-1">
                 {String(task.assignments.length).padStart(2, '0')} Users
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
                  <span>{displayStatus(currentStatus)}</span>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${statusOpen ? 'rotate-180' : ''}`} />
                </button>
                {statusOpen && (
                  <div className="absolute left-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                    {statusOptions.map((s) => (
<button
                         key={s}
                         onClick={() => { setSelectedStatus(s); setStatusOpen(false); }}
                         className={`w-full text-left px-4 py-2.5 text-[13px] hover:bg-slate-50 transition-colors ${
                           currentStatus === s ? 'font-bold text-[#143481]' : 'text-gray-600'
                         }`}
                       >
                         {displayStatus(s)}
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
