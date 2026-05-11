import React, { useState } from 'react';
import { Eye, Edit, Trash2 } from 'lucide-react';
import TaskDetailModal from './TaskDetailModal';
import TaskFormModal, { TaskFormData } from './TaskFormModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import ManagerSidebar from './ManagerSidebar';
import ManagerStats from './ManagerStats';
import ManagerTasksTable from './ManagerTasksTable';
import ManagerProfileHeader from './ManagerProfileHeader';

interface Expert {
  id: string;
  name: string;
  department: string;
  role: string;
  avatar: string;
  tasksCompleted: number;
  totalTasks: number;
}

interface ExpertTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
  assignedExpert: string;
}

const experts: Expert[] = [
  {
    id: '1',
    name: 'Eshetu Lema',
    department: 'Research dep.',
    role: 'Expert',
    avatar: 'EL',
    tasksCompleted: 2,
    totalTasks: 3,
  },
  {
    id: '2',
    name: 'Tesfaye Demeke',
    department: 'Research dep.',
    role: 'Expert',
    avatar: 'TD',
    tasksCompleted: 1,
    totalTasks: 3,
  },
  {
    id: '3',
    name: 'Kibrom Daba',
    department: 'Research dep.',
    role: 'Expert',
    avatar: 'KD',
    tasksCompleted: 3,
    totalTasks: 3,
  },
];

const expertTasks: ExpertTask[] = [
  {
    id: '1',
    title: 'EIC Project phase II',
    description: 'Build secure login, registration, and role-based access control for users.',
    priority: 'High',
    dueDate: '2026-05-10',
    status: 'Pending',
    assignedExpert: 'Temesgen Debebe',
  },
  {
    id: '2',
    title: 'Database Design',
    description: 'Create optimized database structure for users, tasks, and system data.',
    priority: 'Medium',
    dueDate: '2026-05-10',
    status: 'Completed',
    assignedExpert: 'Temesgen Debebe',
  },
  {
    id: '3',
    title: 'Predictive Model Development',
    description: 'Build models to predict outcomes using historical data.',
    priority: 'Low',
    dueDate: '2026-05-10',
    status: 'Not Started',
    assignedExpert: 'Temesgen Debebe',
  },
  {
    id: '4',
    title: 'NLP Processing Pipeline',
    description: 'Develop text analysis system for classification and sentiment analysis.',
    priority: 'Low',
    dueDate: '2026-05-10',
    status: 'Not Started',
    assignedExpert: 'Temesgen Debebe',
  },
  {
    id: '5',
    title: 'Data Visualization Dashboard',
    description: 'Build interactive charts and dashboards for research insights.',
    priority: 'Medium',
    dueDate: '2026-05-12',
    status: 'Pending',
    assignedExpert: 'Eshetu Lema',
  },
  {
    id: '6',
    title: 'API Integration Module',
    description: 'Connect third-party APIs for data ingestion and processing.',
    priority: 'High',
    dueDate: '2026-05-15',
    status: 'Not Started',
    assignedExpert: 'Tesfaye Demeke',
  },
  {
    id: '7',
    title: 'Report Generation System',
    description: 'Automate weekly and monthly reporting for research outcomes.',
    priority: 'Low',
    dueDate: '2026-05-18',
    status: 'Completed',
    assignedExpert: 'Kibrom Daba',
  },
  {
    id: '8',
    title: 'Research Paper Analysis',
    description: 'Analyze research papers for insights and trends.',
    priority: 'Low',
    dueDate: '2026-05-18',
    status: 'Not Started',
    assignedExpert: 'Kibrom Daba',
  },
  {
    id: '9',
    title: 'Develope Paper Analysis',
    description: 'Analyze research papers for insights and trends.',
    priority: 'Low',
    dueDate: '2026-05-18',
    status: 'Completed',
    assignedExpert: 'Kibrom Daba',
  },
  {
    id: '10',
    title: 'Test Task 3',
    description: 'Test task for testing purposes.',
    priority: 'Low',
    dueDate: '2026-05-18',
    status: 'Completed',
    assignedExpert: 'Kibrom Daba',
  },
  
];

export default function ManagerView() {
  const [tasks, setTasks] = useState<ExpertTask[]>(expertTasks);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedTask, setSelectedTask] = useState<ExpertTask | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<ExpertTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<ExpertTask | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [sidebarFilter, setSidebarFilter] = useState('All');
  const [taskSearch, setTaskSearch] = useState('');
  const [taskStatusFilter, setTaskStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const toggleFlag = (id: string) =>
    setFlaggedIds((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const handleDelete = () => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
  };

  const handleSave = (data: TaskFormData) => {
    if (data.id) {
      setTasks((prev) => prev.map((t) => t.id === data.id ? { ...t, ...data, dueDate: data.dueDate } : t));
    } else {
      const newTask: ExpertTask = {
        id: String(Date.now()),
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        status: 'Not Started',
        assignedExpert: selectedExpert?.name ?? 'Unassigned',
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const filteredExperts = experts.filter((e) =>
    e.name.toLowerCase().includes(sidebarSearch.toLowerCase())
  );


  const visibleTasks = expertTasks.filter((t) => {
    const matchesExpert = selectedExpert
      ? t.assignedExpert === selectedExpert.name ||
        /* map expert id->tasks by assignedExpert name approximation */
        experts.find((ex) => ex.id === selectedExpert.id)?.name === selectedExpert.name
      : true;
    const matchesSearch =
      t.title.toLowerCase().includes(taskSearch.toLowerCase()) ||
      t.description.toLowerCase().includes(taskSearch.toLowerCase());
    const matchesStatus = taskStatusFilter === 'All' || t.status === taskStatusFilter;
    return matchesExpert && matchesSearch && matchesStatus;
  });

  const expertTasksFiltered = selectedExpert
    ? tasks.filter((t) => {
        const matchesExpert = t.assignedExpert === selectedExpert.name;
        const matchesSearch = t.title.toLowerCase().includes(taskSearch.toLowerCase()) || t.description.toLowerCase().includes(taskSearch.toLowerCase());
        const matchesStatus = taskStatusFilter === 'All' || t.status === taskStatusFilter;
        return matchesExpert && matchesSearch && matchesStatus;
      })
    : tasks.filter((t) => {
        const matchesSearch = t.title.toLowerCase().includes(taskSearch.toLowerCase()) || t.description.toLowerCase().includes(taskSearch.toLowerCase());
        const matchesStatus = taskStatusFilter === 'All' || t.status === taskStatusFilter;
        return matchesSearch && matchesStatus;
      });

  const totalPages = Math.max(1, Math.ceil(expertTasksFiltered.length / tasksPerPage));
  const paginatedTasks = expertTasksFiltered.slice(
    (currentPage - 1) * tasksPerPage,
    currentPage * tasksPerPage
  );

  const handleExpertClick = (expert: Expert) => {
    if (selectedExpert?.id === expert.id) {
      setSelectedExpert(null);
    } else {
      setSelectedExpert(expert);
      setCurrentPage(1);
    }
  };

  const statsBase = selectedExpert
    ? tasks.filter((t) => t.assignedExpert === selectedExpert.name)
    : tasks;

  const totalTasksCount = statsBase.length;
  const pendingCount = statsBase.filter((t) => t.status === 'Pending').length;
  const completedCount = statsBase.filter((t) => t.status === 'Completed').length;
  const overdueCount = 0;

  return (
    <>
    <div className="flex gap-6 h-[calc(100vh-238px)]">
      {/* ── Left Sidebar ── */}
      <ManagerSidebar
        experts={experts}
        selectedExpert={selectedExpert}
        sidebarSearch={sidebarSearch}
        sidebarFilter={sidebarFilter}
        onExpertClick={handleExpertClick}
        onSidebarSearchChange={setSidebarSearch}
        onSidebarFilterChange={setSidebarFilter}
      />

      {/* ── Right Content ── */}
      <div className="flex-1 flex flex-col gap-5 bg-white border p-4 drop-shadow-sm rounded-xl min-h-full">
        {/* Manager profile header (only when an expert is selected) */}
        <ManagerProfileHeader selectedExpert={selectedExpert} />

        {/* Stats row */}
        <ManagerStats
          totalTasksCount={totalTasksCount}
          pendingCount={pendingCount}
          completedCount={completedCount}
          overdueCount={overdueCount}
        />

        {/* Tasks panel */}
        <ManagerTasksTable
          tasks={expertTasksFiltered}
          selectedExpert={selectedExpert}
          taskSearch={taskSearch}
          taskStatusFilter={taskStatusFilter}
          currentPage={currentPage}
          totalPages={totalPages}
          tasksPerPage={tasksPerPage}
          flaggedIds={flaggedIds}
          onTaskSearchChange={(value: string) => { setTaskSearch(value); setCurrentPage(1); }}
          onTaskStatusFilterChange={(value: string) => { setTaskStatusFilter(value); setCurrentPage(1); }}
          onPageChange={setCurrentPage}
          onTaskView={setSelectedTask}
          onTaskEdit={setTaskToEdit}
          onTaskDelete={setTaskToDelete}
          onToggleFlag={toggleFlag}
          onNewTask={() => setShowCreateForm(true)}
        />
      </div>
    </div>

    {/* View Detail Modal */}
    <TaskDetailModal
      task={selectedTask}
      onClose={() => setSelectedTask(null)}
      onEdit={(task) => { setSelectedTask(null); setTaskToEdit(task as unknown as ExpertTask); }}
    />

    {/* Create / Edit Form Modal */}
    <TaskFormModal
      isOpen={showCreateForm || taskToEdit !== null}
      task={taskToEdit ? { id: taskToEdit.id, title: taskToEdit.title, priority: taskToEdit.priority, startDate: '02/24/2024', dueDate: taskToEdit.dueDate, description: taskToEdit.description, status: taskToEdit.status } : null}
      onClose={() => { setShowCreateForm(false); setTaskToEdit(null); }}
      onSave={handleSave}
    />

    {/* Delete Confirm Dialog */}
    <DeleteConfirmDialog
      isOpen={taskToDelete !== null}
      taskTitle={taskToDelete?.title ?? ''}
      onCancel={() => setTaskToDelete(null)}
      onConfirm={handleDelete}
    />
    </>
  );
}
