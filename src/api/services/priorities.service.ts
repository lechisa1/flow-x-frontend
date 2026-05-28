import apiClient from '../client';
import {
  Priority,
  CreatePriorityDto,
  UpdatePriorityDto,
  PriorityUsage,
  PriorityAnalytics,
  BulkPriorityUpdateDto,
  PriorityStats,
} from '../types/priority.types';

export const prioritiesService = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }): Promise<Priority[]> => {
    const response = await apiClient.get<{ data: Priority[] }>('/priorities', { params });
    return response.data.data;
  },

  getDefault: async (): Promise<Priority[]> => {
    const response = await apiClient.get<{ data: Priority[] }>('/priorities/defaults');
    return response.data.data;
  },

  getUsage: async (): Promise<PriorityUsage[]> => {
    const response = await apiClient.get<{ data: PriorityUsage[] }>('/priorities/usage');
    return response.data.data;
  },

  getAnalytics: async (startDate?: string, endDate?: string): Promise<PriorityAnalytics> => {
    const response = await apiClient.get<{ data: PriorityAnalytics }>('/priorities/analytics', {
      params: { startDate, endDate },
    });
    return response.data.data;
  },

  getById: async (id: string): Promise<Priority> => {
    const response = await apiClient.get<{ data: Priority }>(`/priorities/${id}`);
    return response.data.data;
  },

  getByLevel: async (level: string): Promise<Priority> => {
    const response = await apiClient.get<{ data: Priority }>(`/priorities/level/${level}`);
    return response.data.data;
  },

  create: async (data: CreatePriorityDto): Promise<Priority> => {
    const response = await apiClient.post<{ data: Priority }>('/priorities', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdatePriorityDto): Promise<Priority> => {
    const response = await apiClient.put<{ data: Priority }>(`/priorities/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/priorities/${id}`);
  },

  reorder: async (priorityIds: string[]): Promise<Priority[]> => {
    const response = await apiClient.post<{ data: Priority[] }>('/priorities/reorder', { priority_ids: priorityIds });
    return response.data.data;
  },

  bulkUpdate: async (data: BulkPriorityUpdateDto): Promise<Priority[]> => {
    const response = await apiClient.post<{ data: Priority[] }>('/priorities/bulk-update', data);
    return response.data.data;
  },

  seedDefaults: async (): Promise<void> => {
    await apiClient.post('/priorities/seed');
  },
};