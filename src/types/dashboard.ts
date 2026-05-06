// src/types/dashboard.ts

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'To Do' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  name: string;
  author: string;
  authorRole: string;
  department: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
}

export interface DashboardStats {
  unreadMessages: number;
  activeTasks: number;
  pendingReview: number;
  activeNotices: number;
  forumDiscussions: number;
  totalUsers: number;
  managerialCount: number;
  expertsCount: number;
  otherCount: number;
}