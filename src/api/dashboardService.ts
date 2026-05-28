import { tasksService, prioritiesService } from './services';
import { DashboardStats } from '../types/dashboard';
import { Task } from './types/task.types';

export const fetchDashboardData = async (): Promise<DashboardStats> => {
  const tasks = await tasksService.getAll({ limit: 100 });
  return {
    unreadMessages: 0,
    activeTasks: tasks.filter((t: Task) => t.status === 'in_progress').length,
    pendingReviews: tasks.filter((t: Task) => t.status === 'pending').length,
    activeNotices: tasks.filter((t: Task) => t.status === 'completed').length,
    forumDiscussions: 0,
  };
};

export const fetchRecentTasks = async () => {
  const tasks = await tasksService.getAll({ limit: 10 });
  return tasks.map((task: Task) => ({
    name: task.title,
    author: task.assigned_by?.full_name || 'System',
    role: '',
    date: task.created_at,
    priority: task.priority_level || task.priority_id || 'Medium',
    status: task.status,
  }));
};

export const fetchPriorities = async () => {
  return prioritiesService.getDefault();
};