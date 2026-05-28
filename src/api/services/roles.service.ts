import apiClient from '../client';
import {
  Role,
  Permission,
  CreateRoleDto,
  UpdateRoleDto,
  RolesQueryDto,
  RoleStats,
  BackendRole,
} from '../types/role.types';

export const rolesService = {
  getAll: async (query?: RolesQueryDto): Promise<BackendRole[]> => {
    const response = await apiClient.get<{ data: BackendRole[] }>('/roles', { params: query });
    return response.data.data;
  },

  getStats: async (): Promise<RoleStats> => {
    const response = await apiClient.get<RoleStats>('/roles/stats');
    return response.data;
  },

  getById: async (id: string): Promise<Role> => {
    const response = await apiClient.get<Role>(`/roles/${id}`);
    return response.data;
  },

  create: async (data: CreateRoleDto): Promise<Role> => {
    const response = await apiClient.post<Role>('/roles', data);
    return response.data;
  },

  update: async (id: string, data: UpdateRoleDto): Promise<Role> => {
    const response = await apiClient.put<Role>(`/roles/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/roles/${id}`);
  },

  getPermissions: async (roleId: string): Promise<Permission[]> => {
    const response = await apiClient.get<Permission[]>(`/roles/${roleId}/permissions`);
    return response.data;
  },

  assignPermissions: async (roleId: string, permissionIds: string[]): Promise<Role> => {
    const response = await apiClient.post<Role>(`/roles/${roleId}/permissions`, {
      permission_ids: permissionIds,
    });
    return response.data;
  },

  removePermission: async (roleId: string, permissionId: string): Promise<Role> => {
    const response = await apiClient.delete<Role>(`/roles/${roleId}/permissions/${permissionId}`);
    return response.data;
  },

  getUsers: async (roleId: string, params?: { page?: number; limit?: number }): Promise<any> => {
    const response = await apiClient.get(`/roles/${roleId}/users`, { params });
    return response.data;
  },
};