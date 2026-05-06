// src/api/dashboardService.ts
import axiosInstance from './axiosConfig';
import { DashboardStats, Task } from '../types/dashboard';

export const fetchDashboardData = async (): Promise<DashboardStats> => {
  const response = await axiosInstance.get('/api/dashboard/stats');
  return response.data;
};

export const fetchRecentTasks = async (): Promise<Task[]> => {
  const response = await axiosInstance.get('/api/tasks/recent');
  return response.data;
};