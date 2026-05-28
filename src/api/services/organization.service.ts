import apiClient from '../client';
import {
  OrganizationNode,
  Position,
  UserNode,
  CreateOrgNodeDto,
  UpdateOrgNodeDto,
  MoveOrgNodeDto,
  CreatePositionDto,
  UpdatePositionDto,
  AssignUsersToNodeDto,
  OrganizationStats,
} from '../types/organization.types';

export interface Role {
  role_id: string;
  role_name: string;
  description?: string;
}

export const organizationService = {
  createNode: async (data: CreateOrgNodeDto): Promise<OrganizationNode> => {
    const response = await apiClient.post<OrganizationNode>('/organization/nodes', data);
    return response.data;
  },

  getAllNodes: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    nodeType?: string;
  }): Promise<OrganizationNode[]> => {
    const response = await apiClient.get<{ data: OrganizationNode[] }>('/organization/nodes', { params });
    return response.data.data;
  },

  getTree: async (options?: {
    includeInactive?: boolean;
    maxDepth?: number;
  }): Promise<OrganizationNode[]> => {
    const response = await apiClient.get<{ data: OrganizationNode[] }>('/organization/nodes/tree', {
      params: options,
    });
    return response.data.data;
  },

  getNode: async (id: string): Promise<OrganizationNode> => {
    const response = await apiClient.get<OrganizationNode>(`/organization/nodes/${id}`);
    return response.data;
  },

  updateNode: async (id: string, data: UpdateOrgNodeDto): Promise<OrganizationNode> => {
    const response = await apiClient.put<OrganizationNode>(`/organization/nodes/${id}`, data);
    return response.data;
  },

  moveNode: async (id: string, data: MoveOrgNodeDto): Promise<OrganizationNode> => {
    const response = await apiClient.post<OrganizationNode>(`/organization/nodes/${id}/move`, data);
    return response.data;
  },

  deleteNode: async (id: string): Promise<void> => {
    await apiClient.delete(`/organization/nodes/${id}`);
  },

  getNodeUsers: async (
    nodeId: string,
    params?: { page?: number; limit?: number }
  ): Promise<UserNode[]> => {
    const response = await apiClient.get<UserNode[]>(`/organization/nodes/${nodeId}/users`, {
      params,
    });
    return response.data;
  },

  assignUsersToNode: async (nodeId: string, data: AssignUsersToNodeDto): Promise<any> => {
    const response = await apiClient.post(`/organization/nodes/${nodeId}/users/assign`, data);
    return response.data;
  },

  getMyNodes: async (): Promise<UserNode[]> => {
    const response = await apiClient.get<UserNode[]>('/organization/my-nodes');
    return response.data;
  },

  getUserNodes: async (userId: string): Promise<UserNode[]> => {
    const response = await apiClient.get<UserNode[]>(`/organization/users/${userId}/nodes`);
    return response.data;
  },

  getStats: async (): Promise<OrganizationStats> => {
    const response = await apiClient.get<{ data: OrganizationStats }>('/organization/stats');
    return response.data.data;
  },

  getRoles: async (): Promise<Role[]> => {
    const response = await apiClient.get<{ data: Role[] }>('/roles');
    return response.data.data;
  },
};

export const positionsService = {
  create: async (data: CreatePositionDto): Promise<Position> => {
    const response = await apiClient.post<Position>('/organization/positions', data);
    return response.data;
  },

  getAll: async (params?: { page?: number; limit?: number; search?: string }): Promise<Position[]> => {
    const response = await apiClient.get<Position[]>('/organization/positions', { params });
    return response.data;
  },

  update: async (id: string, data: UpdatePositionDto): Promise<Position> => {
    const response = await apiClient.put<Position>(`/organization/positions/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/organization/positions/${id}`);
  },
};