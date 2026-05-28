import apiClient from '../client';
import { Permission, PermissionsGrouped, PermissionsQueryDto } from '../types/permission.types';

export const permissionsService = {
  getAll: async (query?: PermissionsQueryDto): Promise<Permission[]> => {
    const response = await apiClient.get<Permission[]>('/permissions', { params: query });
    return response.data;
  },

  getGrouped: async (): Promise<PermissionsGrouped> => {
    const response = await apiClient.get<PermissionsGrouped>('/permissions/grouped');
    return response.data;
  },

  getById: async (id: string): Promise<Permission> => {
    const response = await apiClient.get<Permission>(`/permissions/${id}`);
    return response.data;
  },

  getByResource: async (resource: string): Promise<Permission[]> => {
    const response = await apiClient.get<Permission[]>(`/permissions/resource/${resource}`);
    return response.data;
  },
};