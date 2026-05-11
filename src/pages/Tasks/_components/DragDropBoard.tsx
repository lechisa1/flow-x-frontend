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
  closestCenter,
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
  { id: 'todo', title: 'Todo', status: 'Todo' as const },
  { id: 'in-progress', title: 'In Progress', status: 'In Progress' as const },
  { id: 'completed', title: 'Completed', status: 'Completed' as const },
];

function DroppableColumn({ 
  column, 
  children, 
  tasks 
}: { 
  column: typeof columns[0]; 
  children: React.ReactNode; 
  tasks: Task[]; 
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-280px)]">
      <div className="flex items-center justify-between bg-blue-100 p-2 border shadow-sm rounded-lg mb-4 flex-shrink-0">
        <h3 className="font-semibold text-xl font-title text-gray-800">{column.title}</h3>
        <span className="bg-gray-100 text-gray-600 text-lg font-semibold px-2  py-0 aspect-square h-fit bg-blue-900 text-white rounded-lg">
          {tasks.length}
        </span>
      </div>
      
      <div 
        ref={setNodeRef}
        className={`flex-1 rounded-lg p-3 overflow-y-auto transition-colors min-h-0 ${
          isOver ? 'bg-blue-50 border-2 border-blue-300' : 'bg-gray-100 border'
        }`}
        data-column={column.id}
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
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeTaskId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find(t => t.id === activeTaskId);
    
    if (!activeTask) {
      setActiveTask(null);
      return;
    }

    // Check if dropping on a column
    const column = columns.find(col => col.id === overId);
    
    if (column) {
      // Move task to different column
      const updatedTasks = tasks.map(task => 
        task.id === activeTaskId 
          ? { ...task, status: column.status }
          : task
      );
      onTasksChange(updatedTasks);
    } else {
      // Reorder within the same column
      const activeIndex = tasks.findIndex(t => t.id === activeTaskId);
      const overIndex = tasks.findIndex(t => t.id === overId);
      
      if (activeIndex !== overIndex) {
        const updatedTasks = arrayMove(tasks, activeIndex, overIndex);
        onTasksChange(updatedTasks);
      }
    }

    setActiveTask(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-3 gap-6 h-full overflow-hidden" style={{ maxHeight: 'calc(100vh - 280px)' }}>
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.status);
          
          return (
            <DroppableColumn key={column.id} column={column} tasks={columnTasks}>
              <SortableContext
                items={columnTasks.map(t => t.id)}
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
      
      <DragOverlay>
        {activeTask ? (
          <div className="bg-white rounded-lg border-2 border-blue-500 p-4 shadow-lg rotate-2">
            <SortableTask task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
