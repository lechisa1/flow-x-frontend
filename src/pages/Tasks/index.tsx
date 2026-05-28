import React, { useState, useEffect } from "react";
import { Search, Plus, Loader2 } from "lucide-react"; // Added Loader2 for UX
import TaskTable from "./_components/TaskTable";
import ManagerView from "./_components/ManagerView";
import DragDropBoard from "./_components/DragDropBoard";
import TaskFormModal, { TaskFormData } from "./_components/TaskFormModal";
import { tasksService } from "../../api";
import { Task } from "../../api/types/task.types";

// Simplified UI interfaces for your components
interface UiTask {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  status: "Todo" | "In Progress" | "Completed" | "Pending" | "Not Started";
}

interface ListTask {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  status: "Pending" | "Completed" | "Not Started";
}

const mapPriorityToUi = (priorityLevel: string): "High" | "Medium" | "Low" => {
  const lower = priorityLevel?.toLowerCase() || "medium";
  if (lower === "critical" || lower === "high") return "High";
  if (lower === "medium") return "Medium";
  return "Low";
};

const mapStatusToUi = (
  status: string,
): "Pending" | "Completed" | "Not Started" | "Todo" | "In Progress" => {
  const s = status?.toLowerCase() || "";
  if (s === "in_progress") return "In Progress";
  if (s === "completed") return "Completed";
  if (s === "pending") return "Pending";
  if (s === "on_hold" || s === "cancelled") return "Not Started";
  return "Pending";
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

export default function Tasks() {
  const [viewMode, setViewMode] = useState<"expert" | "manager">("expert");
  const [expertLayoutMode, setExpertLayoutMode] = useState<
    "Table" | "Grid-Board"
  >("Table");
  const [managerLayoutMode, setManagerLayoutMode] = useState<
    "Table" | "Grid-Board"
  >("Table");

  // 1. Initialized as empty array - no more mock data
  const [tasks, setTasks] = useState<UiTask[]>([]);
  const [fullTasks, setFullTasks] = useState<Record<string, Task>>({});
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showCreate, setShowCreate] = useState(false);

  // 2. Data Fetching Logic
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksRes = await tasksService.getAll();
      const apiTasks = tasksRes.map((t: Task) => ({
        id: t.task_id,
        title: t.title,
        description: t.description || "",
        priority: mapPriorityToUi(t.priority_level || t.priority || "medium"),
        dueDate: formatDate(t.due_date),
        status: mapStatusToUi(t.status),
      }));

      setTasks(apiTasks);
      setFullTasks(
        tasksRes.reduce((acc: Record<string, Task>, t: Task) => {
          acc[t.task_id] = t;
          return acc;
        }, {}),
      );
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

   // 3. Updated Save Logic to use API correctly without TypeScript errors
const handleSave = async (data: TaskFormData) => {
      try {
        await tasksService.create({
          title: data.title,
          description: data.description,
          priority_id: data.priorityId,
          start_date: data.startDate + "T00:00:00.000Z",
          due_date: data.dueDate + "T00:00:00.000Z",
          assignee_user_ids: data.assigneeIds,
        });
        setShowCreate(false);
        fetchTasks();
      } catch (error) {
        console.error("Failed to create task:", error);
        alert("Error creating task. Please try again.");
      }
    };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const listCompatibleTasks: ListTask[] = filteredTasks.map((task) => {
    let compatibleStatus: "Pending" | "Completed" | "Not Started";
    switch (task.status) {
      case "Todo":
        compatibleStatus = "Not Started";
        break;
      case "In Progress":
        compatibleStatus = "Pending";
        break;
      case "Completed":
        compatibleStatus = "Completed";
        break;
      default:
        compatibleStatus = task.status as
          | "Pending"
          | "Completed"
          | "Not Started";
    }
    return { ...task, status: compatibleStatus } as ListTask;
  });

  const tasksPerPage = 10;
  const totalPages = Math.ceil(listCompatibleTasks.length / tasksPerPage);
  const paginatedTasks = listCompatibleTasks.slice(
    (currentPage - 1) * tasksPerPage,
    currentPage * tasksPerPage,
  );

  const handleViewModeChange = (mode: "expert" | "manager") => {
    setViewMode(mode);
    setCurrentPage(1);
  };

  const activeLayoutMode =
    viewMode === "expert" ? expertLayoutMode : managerLayoutMode;
  const setActiveLayoutMode = (mode: "Table" | "Grid-Board") => {
    if (viewMode === "expert") setExpertLayoutMode(mode);
    else setManagerLayoutMode(mode);
  };

  return (
    <div className="min-h-[calc(100vh-145px)] rounded-xl m-5">
      <div className="flex flex-col bg-white p-4 rounded-lg border">
        {/* Header Section */}
        <div className="flex justify-between items-center pb-4">
          <h1 className="text-2xl font-title pl-2 font-semibold text-[#143481]">
            My Tasks
          </h1>

          <div className="flex items-center gap-3">
            {viewMode === "expert" && (
              <>
                <div className="relative w-60">
                  <Search
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Search ..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-4 pr-9 py-2 border border-gray-200 rounded-lg outline-none bg-white text-sm"
                  />
                </div>

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-4 pr-9 py-2 bg-[#143481] text-white rounded-lg outline-none text-sm font-medium appearance-none cursor-pointer"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 12px center",
                    }}
                  >
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Not Started">Not Started</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowCreate(true)}
                  className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm"
                >
                  <Plus size={16} />
                  New Task
                </button>
              </>
            )}

            {/* Layout Toggle */}
            <div
              className="flex items-center rounded-xl p-1 gap-1"
              style={{
                background: "rgba(20,52,129,0.08)",
                border: "1px solid rgba(20,52,129,0.12)",
              }}
            >
              {(["Table", "Grid-Board"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveLayoutMode(mode)}
                  className={`px-4 py-[7px] rounded-lg text-sm font-semibold transition-all duration-200 ${activeLayoutMode === mode ? "bg-[#143481] text-white shadow-md" : "text-[#143481] hover:bg-white/60"}`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div
              className="flex items-center rounded-xl p-1 gap-1"
              style={{
                background: "rgba(20,52,129,0.08)",
                border: "1px solid rgba(20,52,129,0.12)",
              }}
            >
              {(["expert", "manager"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleViewModeChange(mode)}
                  className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${viewMode === mode ? "bg-[#143481] text-white shadow-md" : "text-[#143481] hover:bg-white/60"}`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div
          className="h-full overflow-y-auto"
          style={{ minHeight: "400px", maxHeight: "calc(100vh - 240px)" }}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 gap-2 text-[#143481]">
              <Loader2 className="animate-spin" size={32} />
              <p className="text-sm font-medium">Loading tasks...</p>
            </div>
          ) : viewMode === "expert" ? (
            expertLayoutMode === "Table" ? (
              <TaskTable
                tasks={paginatedTasks}
                fullTasks={fullTasks}
                currentPage={currentPage}
                totalPages={totalPages}
                totalTasks={listCompatibleTasks.length}
                tasksPerPage={tasksPerPage}
                onPageChange={setCurrentPage}
              />
            ) : (
              <DragDropBoard
                tasks={tasks.filter((task) =>
                  ["Todo", "In Progress", "Completed"].includes(task.status),
                )}
                onTasksChange={setTasks}
              />
            )
          ) : (
            <ManagerView layoutMode={managerLayoutMode} />
          )}
        </div>
      </div>

      <TaskFormModal
        isOpen={showCreate}
        task={null}
        onClose={() => setShowCreate(false)}
        onSave={handleSave}
      />
    </div>
  );
}
