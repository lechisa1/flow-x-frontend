import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import TaskDetailModal from "./TaskDetailModal";
import TaskFormModal, { TaskFormData } from "./TaskFormModal";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import ManagerSidebar from "./ManagerSidebar";
import ManagerDragDropBoard, { ExpertTask } from "./ManagerDragDropBoard";
import ManagerTasksTable from "./ManagerTasksTable";
import { tasksService, usersService } from "../../../api"; // Added usersService import
import { Task } from "../../../api/types/task.types";

export interface Expert {
  id: string;
  name: string;
  department: string;
  role: string;
  avatar: string;
  tasksCompleted: number;
  totalTasks: number;
}

const mapPriorityToUi = (priority: any): "High" | "Medium" | "Low" => {
  const priorityName =
    typeof priority === "object" ? priority?.name || priority?.level : priority;
  const lower = priorityName?.toLowerCase() || "medium";
  if (lower === "critical" || lower === "high") return "High";
  if (lower === "medium") return "Medium";
  return "Low";
};

const mapStatusToManagerView = (
  status: string | undefined,
): "Pending" | "Completed" | "Not Started" => {
  const s = status?.toLowerCase() || "";
  if (s === "in_progress" || s === "pending") return "Pending";
  if (s === "completed") return "Completed";
  return "Not Started";
};

const formatDate = (dateStr?: string): string => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    return d.toISOString().split("T")[0];
  } catch {
    return dateStr;
  }
};

interface ManagerViewProps {
  layoutMode: "Table" | "Grid-Board";
}

export default function ManagerView({ layoutMode }: ManagerViewProps) {
  const [tasks, setTasks] = useState<ExpertTask[]>([]);
  const [experts, setExperts] = useState<Expert[]>([]); // Dynamic experts state replacement
  const [fullTasks, setFullTasks] = useState<Record<string, Task>>({});
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<ExpertTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<ExpertTask | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [sidebarFilter, setSidebarFilter] = useState("All");

  const [taskSearch, setTaskSearch] = useState("");
  const [taskStatusFilter, setTaskStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const tasksPerPage = 8;

  // Master Data Fetch Sync Engine
  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [tasksRes, usersRes] = await Promise.all([
        tasksService.getAll(),
        usersService.getAll(),
      ]);

      // 1. Process tasks mapping cleanly
      const apiTasks = tasksRes.map((t: Task) => {
        const assignees = t.assignees || [];
        const primaryAssignee =
          assignees.length > 0
            ? assignees[0].full_name
            : (t.assigned_by?.full_name ?? "Unassigned");
        return {
          id: t.task_id,
          title: t.title,
          description: t.description || "",
          priority: mapPriorityToUi(t.priority),
          dueDate: formatDate(t.due_date),
          status: mapStatusToManagerView(t.status),
          assignedExpert: primaryAssignee,
        } as ExpertTask;
      });

      // 2. Process experts mapping and parse aggregate real-time metrics
      const mappedExperts: Expert[] = usersRes.map((user: any) => {
        const expertTasks = apiTasks.filter(
          (t) => t.assignedExpert === user.full_name,
        );
        return {
          id: String(user.user_id),
          name: user.full_name,
          department: user.org_node?.node_name || "Research dep.",
          role: user.role_name || "Expert",
          avatar: user.full_name
            ? user.full_name
                .trim()
                .split(/\s+/)
                .map((n: string) => n[0])
                .join("")
                .toUpperCase()
                .substring(0, 2)
            : "EX",
          tasksCompleted: expertTasks.filter((t) => t.status === "Completed")
            .length,
          totalTasks: expertTasks.length,
        };
      });

      setTasks(apiTasks);
      setExperts(mappedExperts);
      setFullTasks(
        tasksRes.reduce((acc: Record<string, Task>, t: Task) => {
          acc[t.task_id] = t;
          return acc;
        }, {}),
      );

      // Keep active sidebar selections correctly linked across re-fetches
      if (selectedExpert) {
        const updatedSelected = mappedExperts.find(
          (e) => e.id === selectedExpert.id,
        );
        setSelectedExpert(updatedSelected || null);
      }
    } catch (error) {
      console.error("Failed to fetch real sync data dashboards:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleDelete = async () => {
    if (!taskToDelete) return;
    try {
      // Opt-in optimization: Call backend endpoint then pull pristine fresh data state matrixes
      // await tasksService.delete(taskToDelete.id);
      setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
      setTaskToDelete(null);
      fetchDashboardData(); // Refreshes sidebar analytics metrics
    } catch (err) {
      console.error("Failed executing delete pipeline routing:", err);
    }
  };

  const handleSave = async (data: TaskFormData) => {
    try {
      if (data.id) {
        // Explicitly patch backend mutations using payload objects
        // await tasksService.update(data.id, data);
        setTasks((prev) =>
          prev.map((t) =>
            t.id === data.id
              ? {
                  ...t,
                  title: data.title,
                  description: data.description,
                  dueDate: data.dueDate,
                  status: data.status,
                  priority: t.priority,
                }
              : t,
          ),
        );
      } else {
        // Handle database generation inserts
        // await tasksService.create(data);
        setTasks((prev) => [
          {
            id: String(Date.now()),
            title: data.title,
            description: data.description,
            priority: "Medium",
            dueDate: data.dueDate,
            status: "Not Started",
            assignedExpert: selectedExpert?.name ?? "Unassigned",
          },
          ...prev,
        ]);
      }
      fetchDashboardData(); // Keep counts aligned dynamically
    } catch (error) {
      console.error("Failed storing payload transaction changes:", error);
    }
  };

  const handleExpertClick = (expert: Expert) =>
    setSelectedExpert((prev) => (prev?.id === expert.id ? null : expert));

  const toggleFlag = (id: string) =>
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const visibleTasks = selectedExpert
    ? tasks.filter((t) => t.assignedExpert === selectedExpert.name)
    : tasks;

  const tableFilteredTasks = visibleTasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(taskSearch.toLowerCase()) ||
      t.description.toLowerCase().includes(taskSearch.toLowerCase());
    const matchStatus =
      taskStatusFilter === "All" || t.status === taskStatusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(tableFilteredTasks.length / tasksPerPage);

  const getEditingTaskPriorityId = () => {
    if (!taskToEdit) return "";
    const rawTarget = fullTasks[taskToEdit.id];
    return rawTarget?.priority_id || (rawTarget?.priority as any)?.id || "";
  };

  return (
    <>
      <div className="flex gap-6 h-[calc(100vh-238px)]">
        <ManagerSidebar
          experts={experts}
          selectedExpert={selectedExpert}
          sidebarSearch={sidebarSearch}
          sidebarFilter={sidebarFilter}
          onExpertClick={handleExpertClick}
          onSidebarSearchChange={setSidebarSearch}
          onSidebarFilterChange={setSidebarFilter}
        />

        <div className="flex-1 flex flex-col bg-white border shadow-sm rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="text-lg font-bold text-[#143481] font-title leading-tight">
                {selectedExpert
                  ? `${selectedExpert.name}'s Tasks`
                  : "All Tasks"}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {layoutMode === "Grid-Board"
                  ? "Drag cards between columns to update status"
                  : "Manage and track all assigned tasks"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-400 capitalize tracking-wide">
                {visibleTasks.length} tasks
              </span>
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm"
              >
                <Plus size={15} />
                New Task
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden p-4">
            {isLoading ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                <div className="w-6 h-6 border-2 border-[#143481] border-t-transparent animate-spin rounded-full" />
                <span className="text-xs font-medium">
                  Synchronizing application nodes...
                </span>
              </div>
            ) : layoutMode === "Grid-Board" ? (
              <ManagerDragDropBoard
                tasks={visibleTasks}
                onTasksChange={setTasks}
              />
            ) : (
              <ManagerTasksTable
                tasks={tableFilteredTasks}
                selectedExpert={selectedExpert}
                taskSearch={taskSearch}
                taskStatusFilter={taskStatusFilter}
                currentPage={currentPage}
                totalPages={totalPages}
                tasksPerPage={tasksPerPage}
                flaggedIds={flaggedIds}
                onTaskSearchChange={(v) => {
                  setTaskSearch(v);
                  setCurrentPage(1);
                }}
                onTaskStatusFilterChange={(v) => {
                  setTaskStatusFilter(v);
                  setCurrentPage(1);
                }}
                onPageChange={setCurrentPage}
                onTaskView={(taskId) => setSelectedTaskId(taskId)}
                onTaskEdit={setTaskToEdit}
                onTaskDelete={setTaskToDelete}
                onToggleFlag={toggleFlag}
                onNewTask={() => setShowCreateForm(true)}
              />
            )}
          </div>
        </div>
      </div>

      <TaskDetailModal
        task={selectedTaskId ? fullTasks[selectedTaskId] || null : null}
        onClose={() => setSelectedTaskId(null)}
        onEdit={(task) => {
          setSelectedTaskId(null);
          setTaskToEdit({
            id: task.task_id,
            title: task.title,
            priority: mapPriorityToUi(task.priority),
            dueDate: formatDate(task.due_date),
            description: task.description || "",
            status: mapStatusToManagerView(task.status),
            assignedExpert:
              task.assignees?.[0]?.full_name ??
              task.assigned_by?.full_name ??
              "Unassigned",
          });
        }}
      />

      <TaskFormModal
        isOpen={showCreateForm || taskToEdit !== null}
        task={
          taskToEdit
            ? {
                id: taskToEdit.id,
                title: taskToEdit.title,
                priorityId: getEditingTaskPriorityId(),
                startDate:
                  formatDate(fullTasks[taskToEdit.id]?.start_date) ||
                  "2026-05-26",
                dueDate: taskToEdit.dueDate,
                description: taskToEdit.description,
                status: taskToEdit.status,
                assigneeIds:
                  fullTasks[taskToEdit.id]?.assignees?.map(
                    (a: any) => a.user_id,
                  ) || [],
              }
            : null
        }
        onClose={() => {
          setShowCreateForm(false);
          setTaskToEdit(null);
        }}
        onSave={handleSave}
      />

      <DeleteConfirmDialog
        isOpen={taskToDelete !== null}
        taskTitle={taskToDelete?.title ?? ""}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}
