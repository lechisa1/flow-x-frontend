import { LucideIcon } from 'lucide-react';

export interface Task {
  name: string;
  author: string;
  role: string;
  date: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  status: 'In Progress' | 'To Do' | 'Done';
}

export interface ChartData {
  name: string;
  current: number;
  previous: number;
}

export interface Notice {
  title: string;
  tag: string;
  color: string;
  text: string;
  time: string;
  bg: string;
}
// Ensure the name is exactly 'DashboardStats' and has 'export'
export interface DashboardStats {
  unreadMessages: number;
  activeTasks: number;
  pendingReviews: number;
  activeNotices: number;
  forumDiscussions: number;
}