import React from 'react';
import TaskTable from './TaskTable';

interface UserViewProps {
  tasks: any[];
  currentPage: number;
  totalPages: number;
  totalTasks: number;
  tasksPerPage: number;
  onPageChange: (page: number) => void;
}

export default function UserView({
  tasks,
  currentPage,
  totalPages,
  totalTasks,
  tasksPerPage,
  onPageChange,
}: UserViewProps) {
  return (
    <TaskTable
      tasks={tasks}
      currentPage={currentPage}
      totalPages={totalPages}
      totalTasks={totalTasks}
      tasksPerPage={tasksPerPage}
      onPageChange={onPageChange}
    />
  );
}
