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
  UniqueIdentifier,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import SortableTask from './SortableTask';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started' | 'Todo' | 'In Progress';
}

interface DragDropBoardProps {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
}

const columns = [
  { id: 'todo',        title: 'Todo',        status: 'Todo'        as const },
  { id: 'in-progress', title: 'In Progress',  status: 'In Progress' as const },
  { id: 'completed',   title: 'Completed',   status: 'Completed'   as const },
];

const COLUMN_IDS = new Set(columns.map((c) => c.id));

/* ─── Custom collision: pointer-within first, rect-intersection fallback ─── */
function customCollision(args: Parameters<typeof pointerWithin>[0]) {
  const hits = pointerWithin(args);
  if (hits.length > 0) return hits;
  return rectIntersection(args);
}

function DroppableColumn({
  column,
  children,
  tasks,
}: {
  column: typeof columns[0];
  children: React.ReactNode;
  tasks: Task[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-280px)]">
      <div className="flex items-center justify-between bg-blue-100 p-2 border shadow-sm rounded-lg mb-4 flex-shrink-0">
        <h3 className="font-semibold text-xl font-title text-gray-800">{column.title}</h3>
        <span className="text-lg font-semibold px-2 py-0 aspect-square h-fit bg-blue-900 text-white rounded-lg">
          {tasks.length}
        </span>
      </div>

      {/* Drop zone — always has a minimum height so it's detectable even when empty */}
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

export default function DragDropBoard({ tasks, onTasksChange }: DragDropBoardProps) {
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  const getTasksByStatus = (status: Task['status']) =>
    tasks.filter((t) => t.status === status);

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTask(tasks.find((t) => t.id === active.id) ?? null);
  };

  /* Move task to new column in real-time as user drags over it */
  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;

    const activeId = active.id as string;
    const overId   = over.id   as string;

    const dragged = tasks.find((t) => t.id === activeId);
    if (!dragged) return;

    // If hovering directly over a column header drop zone
    const targetColumn = columns.find((c) => c.id === overId);
    if (targetColumn && dragged.status !== targetColumn.status) {
      onTasksChange(
        tasks.map((t) =>
          t.id === activeId ? { ...t, status: targetColumn.status } : t,
        ),
      );
      return;
    }

    // If hovering over another task — figure out which column it belongs to
    const overTask = tasks.find((t) => t.id === overId);
    if (overTask && overTask.status !== dragged.status) {
      onTasksChange(
        tasks.map((t) =>
          t.id === activeId ? { ...t, status: overTask.status } : t,
        ),
      );
    }
  };

  /* On drop — handle reordering within same column */
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;

    const activeId = active.id as string;
    const overId   = over.id   as string;

    // If dropped on a column drop zone (not another task), nothing extra needed
    // (onDragOver already moved it to the right column)
    if (COLUMN_IDS.has(overId)) return;

    // Reorder within the same column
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
          const columnTasks = getTasksByStatus(column.status);
          return (
            <DroppableColumn key={column.id} column={column} tasks={columnTasks}>
              <SortableContext
                items={columnTasks.map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {columnTasks.map((task) => (
                    <SortableTask key={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </DroppableColumn>
          );
        })}
      </div>

      <DragOverlay dropAnimation={{ duration: 150, easing: 'ease' }}>
        {activeTask ? (
          <div className="bg-white rounded-lg border-2 border-blue-500 p-4 shadow-xl rotate-1 opacity-95">
            <SortableTask task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
