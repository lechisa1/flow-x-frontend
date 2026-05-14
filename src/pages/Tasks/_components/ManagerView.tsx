import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import TaskDetailModal from './TaskDetailModal';
import TaskFormModal, { TaskFormData } from './TaskFormModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import ManagerSidebar from './ManagerSidebar';
import ManagerDragDropBoard, { ExpertTask } from './ManagerDragDropBoard';

interface Expert {
  id: string;
  name: string;
  department: string;
  role: string;
  avatar: string;
  tasksCompleted: number;
  totalTasks: number;
}

const experts: Expert[] = [
  { id: '1', name: 'Eshetu Lema',    department: 'Research dep.', role: 'Expert', avatar: 'EL', tasksCompleted: 2, totalTasks: 3 },
  { id: '2', name: 'Tesfaye Demeke', department: 'Research dep.', role: 'Expert', avatar: 'TD', tasksCompleted: 1, totalTasks: 3 },
  { id: '3', name: 'Kibrom Daba',    department: 'Research dep.', role: 'Expert', avatar: 'KD', tasksCompleted: 3, totalTasks: 3 },
];

const initialExpertTasks: ExpertTask[] = [
  { id: '1',  title: 'EIC Project phase II',         description: 'Build secure login, registration, and role-based access control.',  priority: 'High',   dueDate: '2026-05-10', status: 'Pending',     assignedExpert: 'Eshetu Lema'    },
  { id: '2',  title: 'Database Design',               description: 'Create optimized database structure for users, tasks, and data.',    priority: 'Medium', dueDate: '2026-05-10', status: 'Completed',   assignedExpert: 'Eshetu Lema'    },
  { id: '3',  title: 'Predictive Model Development',  description: 'Build models to predict outcomes using historical data.',             priority: 'Low',    dueDate: '2026-05-10', status: 'Not Started', assignedExpert: 'Tesfaye Demeke' },
  { id: '4',  title: 'NLP Processing Pipeline',       description: 'Develop text analysis system for classification and sentiment.',     priority: 'Low',    dueDate: '2026-05-10', status: 'Not Started', assignedExpert: 'Tesfaye Demeke' },
  { id: '5',  title: 'Data Visualization Dashboard',  description: 'Build interactive charts and dashboards for research insights.',     priority: 'Medium', dueDate: '2026-05-12', status: 'Pending',     assignedExpert: 'Tesfaye Demeke' },
  { id: '6',  title: 'API Integration Module',        description: 'Connect third-party APIs for data ingestion and processing.',        priority: 'High',   dueDate: '2026-05-15', status: 'Not Started', assignedExpert: 'Kibrom Daba'    },
  { id: '7',  title: 'Report Generation System',      description: 'Automate weekly and monthly reporting for research outcomes.',       priority: 'Low',    dueDate: '2026-05-18', status: 'Completed',   assignedExpert: 'Kibrom Daba'    },
  { id: '8',  title: 'Research Paper Analysis',       description: 'Analyze research papers for insights and trends.',                   priority: 'Low',    dueDate: '2026-05-18', status: 'Not Started', assignedExpert: 'Kibrom Daba'    },
  { id: '9',  title: 'Develop Paper Analysis',        description: 'Analyze research papers for insights and trends.',                   priority: 'Low',    dueDate: '2026-05-18', status: 'Completed',   assignedExpert: 'Kibrom Daba'    },
  { id: '10', title: 'UI/UX Design Review',           description: 'Review and improve user interface design for better user experience.',priority: 'Medium', dueDate: '2026-05-14', status: 'Pending',     assignedExpert: 'Eshetu Lema'    },
];

export default function ManagerView() {
  const [tasks, setTasks]                   = useState<ExpertTask[]>(initialExpertTasks);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedTask, setSelectedTask]     = useState<ExpertTask | null>(null);
  const [taskToEdit, setTaskToEdit]         = useState<ExpertTask | null>(null);
  const [taskToDelete, setTaskToDelete]     = useState<ExpertTask | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [sidebarSearch, setSidebarSearch]   = useState('');
  const [sidebarFilter, setSidebarFilter]   = useState('All');

  const handleDelete = () => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
  };

  const handleSave = (data: TaskFormData) => {
    if (data.id) {
      setTasks((prev) => prev.map((t) => t.id === data.id ? { ...t, ...data } : t));
    } else {
      setTasks((prev) => [{
        id: String(Date.now()),
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        status: 'Not Started',
        assignedExpert: selectedExpert?.name ?? 'Unassigned',
      }, ...prev]);
    }
  };

  const handleExpertClick = (expert: Expert) =>
    setSelectedExpert((prev) => (prev?.id === expert.id ? null : expert));

  /* Filter tasks by selected expert — null means show all */
  const visibleTasks = selectedExpert
    ? tasks.filter((t) => t.assignedExpert === selectedExpert.name)
    : tasks;

  return (
    <>
      <div className="flex gap-6 h-[calc(100vh-238px)]">
        {/* ── Left Sidebar — Available Experts ── */}
        <ManagerSidebar
          experts={experts}
          selectedExpert={selectedExpert}
          sidebarSearch={sidebarSearch}
          sidebarFilter={sidebarFilter}
          onExpertClick={handleExpertClick}
          onSidebarSearchChange={setSidebarSearch}
          onSidebarFilterChange={setSidebarFilter}
        />

        {/* ── Right Panel — Drag & Drop Board ── */}
        <div className="flex-1 flex flex-col bg-white border drop-shadow-sm rounded-xl overflow-hidden">
          {/* Board header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="text-lg font-bold text-[#143481] font-title leading-tight">
                {selectedExpert ? `${selectedExpert.name}'s Tasks` : 'All Tasks — Board View'}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Drag cards between columns to update status</p>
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

          {/* Board body */}
          <div className="flex-1 overflow-hidden p-4">
            <ManagerDragDropBoard tasks={visibleTasks} onTasksChange={setTasks} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <TaskDetailModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onEdit={(task) => { setSelectedTask(null); setTaskToEdit(task as unknown as ExpertTask); }}
      />

      <TaskFormModal
        isOpen={showCreateForm || taskToEdit !== null}
        task={taskToEdit ? {
          id: taskToEdit.id, title: taskToEdit.title, priority: taskToEdit.priority,
          startDate: '02/24/2024', dueDate: taskToEdit.dueDate,
          description: taskToEdit.description, status: taskToEdit.status,
        } : null}
        onClose={() => { setShowCreateForm(false); setTaskToEdit(null); }}
        onSave={handleSave}
      />

      <DeleteConfirmDialog
        isOpen={taskToDelete !== null}
        taskTitle={taskToDelete?.title ?? ''}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}
