import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import TaskTable from './_components/TaskTable';
import ManagerView from './_components/ManagerView';
import DragDropBoard from './_components/DragDropBoard';
import TaskFormModal, { TaskFormData } from './_components/TaskFormModal';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started' | 'Todo' | 'In Progress';
}

interface ListTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
}

const initialTasks: Task[] = [
  { id: '1', title: 'EIC Project phase II',        description: 'Build secure login, registration, and role-based access control for users.', priority: 'High',   dueDate: '2026-05-10', status: 'Todo' },
  { id: '2', title: 'Database Design',              description: 'Create optimized database structure for users, tasks, and system data.',       priority: 'Medium', dueDate: '2026-05-10', status: 'In Progress' },
  { id: '3', title: 'Predictive Model Development', description: 'Build models to predict outcomes using historical data.',                        priority: 'Low',    dueDate: '2026-05-10', status: 'Todo' },
  { id: '4', title: 'NLP Processing Pipeline',      description: 'Develop text analysis system for classification and sentiment analysis.',        priority: 'Low',    dueDate: '2026-05-10', status: 'Completed' },
  { id: '5', title: 'UI/UX Design Review',          description: 'Review and improve user interface design for better user experience.',           priority: 'Medium', dueDate: '2026-05-12', status: 'Todo' },
  { id: '6', title: 'API Documentation',            description: 'Create comprehensive API documentation for all endpoints.',                      priority: 'High',   dueDate: '2026-05-11', status: 'In Progress' },
  { id: '7', title: 'Testing Suite Setup',          description: 'Set up automated testing suite with unit and integration tests.',                priority: 'Medium', dueDate: '2026-05-13', status: 'Todo' },
  { id: '8', title: 'Performance Optimization',     description: 'Optimize application performance and reduce load times.',                        priority: 'Low',    dueDate: '2026-05-15', status: 'Completed' },
];

export default function Tasks() {
  const [viewMode, setViewMode]                     = useState<'expert' | 'manager'>('expert');
  const [expertLayoutMode, setExpertLayoutMode]     = useState<'Table' | 'Grid-Board'>('Table');
  const [managerLayoutMode, setManagerLayoutMode]   = useState<'Table' | 'Grid-Board'>('Table');
  const [tasks, setTasks]                           = useState<Task[]>(initialTasks);
  const [searchTerm, setSearchTerm]                 = useState('');
  const [statusFilter, setStatusFilter]             = useState('all');
  const [currentPage, setCurrentPage]               = useState(1);
  const [showCreate, setShowCreate]                 = useState(false);

  const handleSave = (data: TaskFormData) => {
    const newTask: Task = {
      id: String(Date.now()),
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.dueDate,
      status: 'Not Started',
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const listCompatibleTasks: ListTask[] = filteredTasks.map(task => {
    let compatibleStatus: 'Pending' | 'Completed' | 'Not Started';
    switch (task.status) {
      case 'Todo':        compatibleStatus = 'Not Started'; break;
      case 'In Progress': compatibleStatus = 'Pending';     break;
      case 'Completed':   compatibleStatus = 'Completed';   break;
      default:            compatibleStatus = task.status as 'Pending' | 'Completed' | 'Not Started';
    }
    return { ...task, status: compatibleStatus } as ListTask;
  });

  const tasksPerPage   = 10;
  const totalPages     = Math.ceil(listCompatibleTasks.length / tasksPerPage);
  const paginatedTasks = listCompatibleTasks.slice(
    (currentPage - 1) * tasksPerPage,
    currentPage * tasksPerPage,
  );

  const handleViewModeChange = (mode: 'expert' | 'manager') => {
    setViewMode(mode);
    setCurrentPage(1);
  };

  /* Active layout mode depends on which view is showing */
  const activeLayoutMode    = viewMode === 'expert' ? expertLayoutMode : managerLayoutMode;
  const setActiveLayoutMode = (mode: 'Table' | 'Grid-Board') => {
    if (viewMode === 'expert') setExpertLayoutMode(mode);
    else setManagerLayoutMode(mode);
  };

  return (
    <div className="min-h-[calc(100vh-145px)] rounded-xl m-5">
      {/* ── Header card ── */}
      <div className="flex flex-col bg-white p-4 rounded-lg border">

        {/* ── Top bar ── */}
        <div className="flex justify-between items-center pb-4">
          <h1 className="text-2xl font-title pl-2 font-semibold text-[#143481]">My Tasks</h1>

          <div className="flex items-center gap-3">

            {/* Expert-only controls: search + status + new task */}
            {viewMode === 'expert' && (
              <>
                {/* Search */}
                <div className="relative w-60">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search ..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                    className="w-full pl-4 pr-9 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-sm"
                  />
                </div>

                {/* Status filter */}
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                    className="pl-4 pr-9 py-2 bg-[#143481] text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium appearance-none cursor-pointer"
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '10px 10px',
                    }}
                  >
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Not Started">Not Started</option>
                  </select>
                </div>

                {/* New Task button */}
                <button
                  onClick={() => setShowCreate(true)}
                  className="flex items-center gap-1.5 bg-[#143481] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1a42a8] transition-colors shadow-sm"
                >
                  <Plus size={16} />
                  New Task
                </button>
              </>
            )}

            {/* ── Table / Grid-Board toggle — visible for BOTH views ── */}
            <div
              className="flex items-center rounded-xl p-1 gap-1"
              style={{ background: 'rgba(20,52,129,0.08)', border: '1px solid rgba(20,52,129,0.12)' }}
            >
              {(['Table', 'Grid-Board'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveLayoutMode(mode)}
                  className={`px-4 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                    activeLayoutMode === mode
                      ? 'bg-[#143481] text-white shadow-md'
                      : 'text-[#143481] hover:bg-white/60'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* ── Expert / Manager tab toggle ── */}
            <div
              className="flex items-center rounded-xl p-1 gap-1"
              style={{ background: 'rgba(20,52,129,0.08)', border: '1px solid rgba(20,52,129,0.12)' }}
            >
              {(['expert', 'manager'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleViewModeChange(mode)}
                  className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                    viewMode === mode
                      ? 'bg-[#143481] text-white shadow-md'
                      : 'text-[#143481] hover:bg-white/60'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Expert View content ── */}
        {viewMode === 'expert' && (
          <div className="h-full overflow-y-auto" style={{ maxHeight: 'calc(100vh - 240px)' }}>
            {expertLayoutMode === 'Table' ? (
              <TaskTable
                tasks={paginatedTasks}
                currentPage={currentPage}
                totalPages={totalPages}
                totalTasks={listCompatibleTasks.length}
                tasksPerPage={tasksPerPage}
                onPageChange={setCurrentPage}
              />
            ) : (
              <DragDropBoard
                tasks={tasks.filter(task =>
                  task.status === 'Todo' ||
                  task.status === 'In Progress' ||
                  task.status === 'Completed',
                )}
                onTasksChange={setTasks}
              />
            )}
          </div>
        )}

        {/* ── Manager View content ── */}
        {viewMode === 'manager' && (
          <ManagerView layoutMode={managerLayoutMode} />
        )}
      </div>

      {/* Create Task Modal */}
      <TaskFormModal
        isOpen={showCreate}
        task={null}
        onClose={() => setShowCreate(false)}
        onSave={handleSave}
      />
    </div>
  );
}
