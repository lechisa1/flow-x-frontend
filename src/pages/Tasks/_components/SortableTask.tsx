import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Calendar, Flag } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Not Started' | 'Todo' | 'In Progress';
}

interface SortableTaskProps {
  task: Task;
}

export default function SortableTask({ task }: SortableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-600 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-600 border-green-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:drop-shadow-md transition-shadow duration-300 cursor-move"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            {...attributes}
            {...listeners}
            className="p-1 rounded hover:bg-gray-100 cursor-grab active:cursor-grabbing"
          >
            <GripVertical size={19} className="text-gray-500" />
          </div>
          <h4 className="font-semibold text-gray-800 text-lg font-title">{task.title}</h4>
        </div>
        <span className={`px-2 py-1 rounded-full text-sm font-semibold border ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
      </div>
      
      <p className="text-base text-gray-800 mb-2">{task.description}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-gray-800">
          <Calendar size={12} />
          <span>{task.dueDate}</span>
        </div>
        <Flag size={12} className="text-gray-800" />
      </div>
    </div>
  );
}
