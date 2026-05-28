import apiClient from '../client';
import {
  Task,
  TaskType,
  CreateTaskDto,
  UpdateTaskDto,
  TaskFilterDto,
  AssignUsersDto,
  CreateTaskTypeDto,
  CrossNodeRequest,
  CreateCrossNodeRequestDto,
  ApproveRequestDto,
  CreateTaskFromRequestDto,
} from '../types/task.types';

export const tasksService = {
  getAll: async (filter?: TaskFilterDto): Promise<Task[]> => {
    const response = await apiClient.get<{ data: Task[] }>('/tasks', { params: filter });
    return response.data.data;
  },

  getAnalytics: async (nodeId?: string): Promise<any> => {
    const response = await apiClient.get('/tasks/analytics', { params: { nodeId } });
    return response.data;
  },

  getById: async (id: string): Promise<Task> => {
    const response = await apiClient.get<{ data: Task }>(`/tasks/${id}`);
    return response.data.data;
  },

  create: async (data: CreateTaskDto): Promise<Task> => {
    const response = await apiClient.post<{ data: Task }>('/tasks', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateTaskDto): Promise<Task> => {
    const response = await apiClient.put<{ data: Task }>(`/tasks/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },

  submitUpdate: async (id: string, content: string): Promise<Task> => {
    const response = await apiClient.post<{ data: Task }>(`/tasks/${id}/updates`, { content });
    return response.data.data;
  },

  addFeedback: async (id: string, content: string, rating?: number): Promise<Task> => {
    const response = await apiClient.post<{ data: Task }>(`/tasks/${id}/feedback`, { content, rating });
    return response.data.data;
  },

  assignUsers: async (id: string, userIds: string[]): Promise<Task> => {
    const response = await apiClient.post<{ data: Task }>(`/tasks/${id}/assign`, { user_ids: userIds });
    return response.data.data;
  },

  removeAssignee: async (id: string, userId: string): Promise<Task> => {
    const response = await apiClient.delete<{ data: Task }>(`/tasks/${id}/assign/${userId}`);
    return response.data.data;
  },
};

export const taskTypesService = {
  getAll: async (): Promise<TaskType[]> => {
    const response = await apiClient.get<{ data: TaskType[] }>('/tasks/types');
    return response.data.data;
  },

  create: async (data: CreateTaskTypeDto): Promise<TaskType> => {
    const response = await apiClient.post<{ data: TaskType }>('/tasks/types', data);
    return response.data.data;
  },
};

export const crossNodeRequestsService = {
  create: async (data: CreateCrossNodeRequestDto): Promise<CrossNodeRequest> => {
    const response = await apiClient.post<{ data: CrossNodeRequest }>('/tasks/cross-node-requests', data);
    return response.data.data;
  },

  getPending: async (nodeId?: string): Promise<CrossNodeRequest[]> => {
    const response = await apiClient.get<{ data: CrossNodeRequest[] }>('/tasks/cross-node-requests/pending', {
      params: { nodeId },
    });
    return response.data.data;
  },

  getMyRequests: async (): Promise<CrossNodeRequest[]> => {
    const response = await apiClient.get<{ data: CrossNodeRequest[] }>('/tasks/cross-node-requests/my-requests');
    return response.data.data;
  },

  approve: async (id: string, status: 'approved' | 'rejected', comment?: string): Promise<any> => {
    const response = await apiClient.put(`/tasks/cross-node-requests/${id}`, { status, comment });
    return response.data;
  },

  createTaskFromRequest: async (id: string, data: CreateTaskFromRequestDto): Promise<Task> => {
    const response = await apiClient.post<{ data: Task }>(`/tasks/cross-node-requests/${id}/create-task`, data);
    return response.data.data;
  },
};