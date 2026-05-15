import React from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Calendar, Flag, User } from 'lucide-react';

export interface ExpertTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started';
  assignedExpert: string;
}

interface ManagerDragDropBoardProps {
  tasks: ExpertTask[];
  onTasksChange: (tasks: ExpertTask[]) => void;
}

/* ─── Column definitions ───────────────────────────────── */
const columns = [
  { id: 'not-started', title: 'Not Started', status: 'Not Started' as const },
  { id: 'pending',     title: 'In Progress',  status: 'Pending'     as const },
  { id: 'completed',   title: 'Completed',   status: 'Completed'   as const },
];

const COLUMN_IDS = new Set(columns.map((c) => c.id));

/* ─── Custom collision: pointer-within first, fallback rect ─ */
function customCollision(args: Parameters<typeof pointerWithin>[0]) {
  const hits = pointerWithin(args);
  if (hits.length > 0) return hits;
  return rectIntersection(args);
}

/* ─── Priority colours ──────────────────────────────────── */
function priorityClass(priority: string) {
  switch (priority) {
    case 'High':   return 'bg-red-100 text-red-600 border-red-200';
    case 'Medium': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
    case 'Low':    return 'bg-green-100 text-green-600 border-green-200';
    default:       return 'bg-gray-100 text-gray-600 border-gray-200';
  }
}

/* ─── Plain card (no DnD hooks) — used inside DragOverlay ── */
function ManagerTaskCard({ task }: { task: ExpertTask }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm cursor-move">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <GripVertical size={18} className="text-gray-400 flex-none" />
          <h4 className="font-semibold text-gray-800 text-[15px] font-title leading-snug">
            {task.title}
          </h4>
        </div>
        <span className={`ml-2 flex-none px-2 py-1 rounded-full text-xs font-semibold border ${priorityClass(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar size={12} />
            <span>{task.dueDate}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#143481] font-medium">
            <User size={12} />
            <span>{task.assignedExpert}</span>
          </div>
        </div>
        <Flag size={12} className="text-gray-400" />
      </div>
    </div>
  );
}

/* ─── Sortable card (wraps plain card + DnD hooks) ──────── */
function SortableManagerTask({ task }: { task: ExpertTask }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="hover:drop-shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing"
    >
      <ManagerTaskCard task={task} />
    </div>
  );
}

/* ─── Droppable column ──────────────────────────────────── */
function DroppableColumn({
  column, tasks, children,
}: {
  column: typeof columns[0];
  tasks: ExpertTask[];
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const headerClass =
    column.id === 'not-started' ? 'bg-slate-100 border-slate-200' :
    column.id === 'pending'     ? 'bg-blue-100 border-blue-200'   :
                                  'bg-green-100 border-green-200';

  const countClass =
    column.id === 'not-started' ? 'bg-slate-700' :
    column.id === 'pending'     ? 'bg-[#143481]'  :
                                  'bg-green-700';

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-280px)]">
      <div className={`flex items-center justify-between border p-2 shadow-sm rounded-lg mb-4 flex-shrink-0 ${headerClass}`}>
        <h3 className="font-semibold text-xl font-title text-gray-800">{column.title}</h3>
        <span className={`text-white text-sm font-bold px-2.5 py-0.5 rounded-lg ${countClass}`}>
          {tasks.length}
        </span>
      </div>

      {/* Always give the drop zone a minimum height so empty columns are detectable */}
      <div
        ref={setNodeRef}
        className={`flex-1 rounded-lg p-3 overflow-y-auto transition-all duration-150 min-h-[80px] ${
          isOver
            ? 'bg-blue-50 border-2 border-blue-400 shadow-inner'
            : 'bg-gray-100 border border-gray-200'
        }`}
        style={{ maxHeight: 'calc(100vh - 10px)' }}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Board ─────────────────────────────────────────────── */
export default function ManagerDragDropBoard({ tasks, onTasksChange }: ManagerDragDropBoardProps) {
  const [activeTask, setActiveTask] = React.useState<ExpertTask | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const getByStatus = (status: ExpertTask['status']) =>
    tasks.filter((t) => t.status === status);

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTask(tasks.find((t) => t.id === active.id) ?? null);
  };

  /* Move task to new column in real-time as the user drags over it */
  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const activeId = active.id as string;
    const overId   = over.id   as string;
    const dragged  = tasks.find((t) => t.id === activeId);
    if (!dragged) return;

    // Hovering directly over a column drop zone
    const targetColumn = columns.find((c) => c.id === overId);
    if (targetColumn && dragged.status !== targetColumn.status) {
      onTasksChange(tasks.map((t) =>
        t.id === activeId ? { ...t, status: targetColumn.status } : t,
      ));
      return;
    }

    // Hovering over another task — use its column
    const overTask = tasks.find((t) => t.id === overId);
    if (overTask && overTask.status !== dragged.status) {
      onTasksChange(tasks.map((t) =>
        t.id === activeId ? { ...t, status: overTask.status } : t,
      ));
    }
  };

  /* On drop — handle within-column reordering */
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;
    const activeId = active.id as string;
    const overId   = over.id   as string;

    if (COLUMN_IDS.has(overId)) return; // column drop already handled by onDragOver

    const activeIdx = tasks.findIndex((t) => t.id === activeId);
    const overIdx   = tasks.findIndex((t) => t.id === overId);
    if (activeIdx !== -1 && overIdx !== -1 && activeIdx !== overIdx) {
      onTasksChange(arrayMove(tasks, activeIdx, overIdx));
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollision}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        className="grid grid-cols-3 gap-6 h-full overflow-hidden"
        style={{ maxHeight: 'calc(100vh - 280px)' }}
      >
        {columns.map((column) => {
          const colTasks = getByStatus(column.status);
          return (
            <DroppableColumn key={column.id} column={column} tasks={colTasks}>
              <SortableContext items={colTasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {colTasks.map((task) => (
                    <SortableManagerTask key={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </DroppableColumn>
          );
        })}
      </div>

      <DragOverlay dropAnimation={{ duration: 150, easing: 'ease' }}>
        {activeTask ? (
          <div className="border-2 border-blue-500 rounded-lg shadow-xl rotate-1 opacity-95">
            <ManagerTaskCard task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
