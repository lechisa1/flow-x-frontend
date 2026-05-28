import React, { useState, useEffect, useRef } from "react";
import { X, Search, ChevronDown, Loader2 } from "lucide-react";
import { usersService } from "../../../api/services/auth.service";
import { prioritiesService } from "../../../api/services/priorities.service";
import { Priority } from "../../../api/types/priority.types";

export interface TaskFormData {
  id?: string;
  title: string;
  priorityId: string;
  startDate: string;
  dueDate: string;
  description: string;
  status: "Pending" | "Completed" | "Not Started";
  assigneeIds?: string[];
}

interface DynamicAssignee {
  id: string;
  name: string;
  role: string;
  department: string;
  checked: boolean;
  initials: string;
}

interface TaskFormModalProps {
  task: any | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TaskFormData) => void;
}

const getTodayDateString = () => {
  return new Date().toISOString().split("T")[0];
};

export default function TaskFormModal({
  task,
  isOpen,
  onClose,
  onSave,
}: TaskFormModalProps) {
  const isEditMode = task !== null;

  // Form Field States
  const [title, setTitle] = useState("");
  const [priorityId, setPriorityId] = useState("");
  const [status, setStatus] = useState<"Pending" | "Completed" | "Not Started">(
    "Not Started",
  );
  const [startDate, setStartDate] = useState(getTodayDateString());
  const [dueDate, setDueDate] = useState(getTodayDateString());
  const [description, setDescription] = useState("");

  // Dynamic Lookup Directories
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [assignees, setAssignees] = useState<DynamicAssignee[]>([]);
  const [assigneeSearch, setAssigneeSearch] = useState("");

  // Interface Indicators
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingPriorities, setLoadingPriorities] = useState(false);

  // File Tracking States
  const [fileName, setFileName] = useState("No File Chosen");
  const fileRef = useRef<HTMLInputElement>(null);

  // Phase 1: Fetch active system user directory and operational backend priority tiers
  useEffect(() => {
    const loadFormDependencies = async () => {
      if (!isOpen) return;

      // Async User Core Extraction
      const loadSystemUsers = async () => {
        try {
          setLoadingUsers(true);
          const response = (await usersService.getAll()) as any;
          const userList =
            response?.data || (Array.isArray(response) ? response : []);

          const mappedAssignees: DynamicAssignee[] = userList.map(
            (user: any) => {
              const nameParts = user.full_name
                ? user.full_name.trim().split(/\s+/)
                : ["U"];
              const initials =
                nameParts.length > 1
                  ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
                  : `${nameParts[0][0]}`.toUpperCase();

              const displayRole =
                user.assigned_roles?.[0]?.role?.role_name || "User";
              const displayDept = user.org_node?.node_name || "General";
              const isCurrentlyAssigned =
                task?.assigneeIds?.includes(user.user_id) || false;

              return {
                id: user.user_id,
                name: user.full_name || "Unknown User",
                role: displayRole,
                department: displayDept,
                initials: initials,
                checked: isCurrentlyAssigned,
              };
            },
          );

          setAssignees(mappedAssignees);
        } catch (err) {
          console.error(
            "Could not load user directory for assignees context:",
            err,
          );
        } finally {
          setLoadingUsers(false);
        }
      };

      // Async Priority Lookup Matrix Fetching
      const loadDatabasePriorities = async () => {
        try {
          setLoadingPriorities(true);
          const priorityData = await prioritiesService.getAll();
          setPriorities(priorityData || []);

          // Fallback selection optimization for new tasks
          if (!task && priorityData && priorityData.length > 0) {
            const standardOption =
              priorityData.find((p: Priority) => p.is_default) ||
              priorityData[0];

            // Clean direct mapping using your explicit interface keys
            setPriorityId(standardOption?.priority_id || "");
          }
        } catch (err) {
          console.error(
            "Database Priority parameters initialization failure:",
            err,
          );
        } finally {
          setLoadingPriorities(false);
        }
      };

      // Concurrently kick-off pipeline initialization blocks
      loadSystemUsers();
      loadDatabasePriorities();
    };

    loadFormDependencies();
  }, [isOpen, task]);

  // Phase 2: Form synchronization lifecycle management handlers
  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setPriorityId(task.priorityId || task.priority?.priority_id || "");
      setStatus(task.status ?? "Not Started");
      setStartDate(task.startDate || getTodayDateString());
      setDueDate(task.dueDate || getTodayDateString());
      setDescription(task.description || "");
    } else {
      setTitle("");
      setStatus("Not Started");
      setStartDate(getTodayDateString());
      setDueDate(getTodayDateString());
      setDescription("");
      setFileName("No File Chosen");
      if (priorities.length > 0) {
        const standardOption =
          priorities.find((p: Priority) => p.is_default) || priorities[0];

        setPriorityId(standardOption ? standardOption.priority_id : "");
      }
    }
  }, [task, isOpen, priorities]);

  if (!isOpen) return null;

  const filteredAssignees = assignees.filter(
    (a) =>
      a.name.toLowerCase().includes(assigneeSearch.toLowerCase()) ||
      a.department.toLowerCase().includes(assigneeSearch.toLowerCase()),
  );
  const selectedAssignees = assignees.filter((a) => a.checked);

  const toggleAssignee = (id: string) =>
    setAssignees((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a)),
    );

  const removeAssignee = (id: string) =>
    setAssignees((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: false } : a)),
    );

  const handleSave = () => {
    if (!title.trim()) return;

    const selectedIds = assignees.filter((a) => a.checked).map((a) => a.id);

    onSave({
      id: task?.id,
      title: title.trim(),
      priorityId,
      startDate,
      dueDate,
      description,
      status,
      assigneeIds: selectedIds,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl w-full max-w-[600px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header Block */}
        <div className="flex items-start justify-between px-7 py-5 bg-[#143481] text-white flex-none">
          <div>
            <h2 className="text-lg font-bold leading-tight">
              {isEditMode
                ? "Task Detail Configuration"
                : "Create New System Task"}
            </h2>
            <p className="text-xs text-blue-200 mt-0.5">
              {isEditMode
                ? "Modify tracking, execution schedules, and member parameters"
                : "Configure context fields and distribute to operational entities"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Input Scrolling Containment Area */}
        <div className="overflow-y-auto flex-1 p-7 space-y-5 bg-slate-50/40">
          {/* Primary Row Context Container */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Task Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Specify administrative milestone objective name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] transition-all text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Priority Level <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={priorityId}
                  onChange={(e) => setPriorityId(e.target.value)}
                  disabled={loadingPriorities}
                  className="w-full appearance-none px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] cursor-pointer disabled:opacity-50"
                >
                  {loadingPriorities ? (
                    <option className="text-slate-700 bg-white">
                      Loading Database Options...
                    </option>
                  ) : priorities.length > 0 ? (
                    priorities.map((p: Priority) => (
                      <option
                        key={p.priority_id}
                        value={p.priority_id}
                        className="text-slate-700 bg-white"
                      >
                        {p.name || p.level}
                      </option>
                    ))
                  ) : (
                    <option value="" className="text-slate-700 bg-white">
                      No Priorities Configured
                    </option>
                  )}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
              </div>
            </div>

            {isEditMode && (
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Task Status
                </label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(
                        e.target.value as
                          | "Pending"
                          | "Completed"
                          | "Not Started",
                      )
                    }
                    className="w-full appearance-none px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] cursor-pointer"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Pending">In Progress / Pending</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Date Tracking Elements Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Start Execution Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] uppercase text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Target Completion Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] uppercase text-xs"
                />
              </div>
            </div>
          </div>

          {/* Descriptive Outlines Container */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Detailed Requirements Description
            </label>
            <textarea
              placeholder="Provide clean breakdown criteria parameters for team performance benchmarks..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481]"
            />
          </div>

          {/* Member Directives Block Layer */}
          <div className="bg-slate-100/80 rounded-2xl p-4 border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <span className="text-sm font-bold text-slate-800">
                Operational System Allocation
              </span>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    placeholder="Filter name or division..."
                    value={assigneeSearch}
                    onChange={(e) => setAssigneeSearch(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none w-44"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 max-h-40 overflow-y-auto divide-y divide-slate-100">
              {loadingUsers ? (
                <div className="flex items-center justify-center py-6 text-slate-400 gap-2 text-xs">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading system directory profiles...</span>
                </div>
              ) : filteredAssignees.length > 0 ? (
                filteredAssignees.map((assignee) => (
                  <label
                    key={assignee.id}
                    className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors select-none"
                  >
                    <input
                      type="checkbox"
                      checked={assignee.checked}
                      onChange={() => toggleAssignee(assignee.id)}
                      className="w-4 h-4 text-[#143481] border-slate-300 rounded focus:ring-[#143481]"
                    />
                    <span className="text-xs text-slate-700">
                      <span className="font-semibold">{assignee.name}</span>
                      <span className="text-slate-400 font-normal">
                        {" "}
                        — {assignee.role} ({assignee.department})
                      </span>
                    </span>
                  </label>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-slate-400">
                  No organizational members match filter
                </div>
              )}
            </div>
          </div>

          {/* Quick Remove Action Badges Area */}
          {selectedAssignees.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedAssignees.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-full text-xs font-semibold shadow-sm animate-in fade-in zoom-in-95 duration-100"
                >
                  <div className="w-4 h-4 rounded-full bg-[#143481] text-white flex items-center justify-center text-[9px] font-bold">
                    {a.initials}
                  </div>
                  <span className="truncate max-w-[100px]">{a.name}</span>
                  <button
                    onClick={() => removeAssignee(a.id)}
                    className="text-slate-400 hover:text-rose-500 p-0.5 rounded-full transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Simulated External Assets Upload Widget */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Supporting Payload Documentation
            </label>
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border-r border-slate-200 text-xs font-bold text-slate-700 transition-colors"
              >
                Attach Manifest
              </button>
              <span className="px-4 text-xs text-slate-400 truncate">
                {fileName}
              </span>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={(e) =>
                  setFileName(e.target.files?.[0]?.name ?? "No File Chosen")
                }
              />
            </div>
          </div>
        </div>

        {/* Footer Actions Box */}
        <div className="flex justify-end gap-3 px-7 py-4 border-t border-slate-100 bg-white flex-none">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!title.trim() || loadingPriorities}
            className="px-6 py-2 bg-[#143481] text-white rounded-xl text-xs font-bold hover:bg-[#1a42a8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-blue-900/10"
          >
            {isEditMode ? "Commit Variations" : "Publish New Milestone"}
          </button>
        </div>
      </div>
    </div>
  );
}
