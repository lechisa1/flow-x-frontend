import apiClient from '../client';
import {
  Resource,
  Category,
  CreateResourceDto,
  UpdateResourceDto,
  ResourceFilterDto,
  AddCommentDto,
  AddReviewDto,
  CreateCategoryDto,
  UpdateCategoryDto,
  ResourceAnalytics,
  ResourceComment,
  ResourceReview,
} from '../types/resource.types';

export const resourcesService = {
  getAll: async (filter?: ResourceFilterDto): Promise<Resource[]> => {
    const response = await apiClient.get<{ data: Resource[] }>('/resources', { params: filter });
    return response.data.data;
  },

  getAnalytics: async (): Promise<ResourceAnalytics> => {
    const response = await apiClient.get<{ data: ResourceAnalytics }>('/resources/analytics');
    return response.data.data;
  },

  getFavorites: async (page = 1, limit = 20): Promise<Resource[]> => {
    const response = await apiClient.get<{ data: Resource[] }>('/resources/favorites', {
      params: { page, limit },
    });
    return response.data.data;
  },

  getById: async (id: string): Promise<Resource> => {
    const response = await apiClient.get<{ data: Resource }>(`/resources/${id}`);
    return response.data.data;
  },

  create: async (data: CreateResourceDto, file?: File): Promise<Resource> => {
    const formData = new FormData();
    formData.append('title', data.title);
    if (data.description) formData.append('description', data.description);
    if (data.org_node_id) formData.append('org_node_id', data.org_node_id);
    if (data.tags) formData.append('tags', JSON.stringify(data.tags));
    if (data.category_ids) formData.append('category_ids', JSON.stringify(data.category_ids));
    if (file) formData.append('file', file);

    const response = await apiClient.post<{ data: Resource }>('/resources', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  createForOrgNode: async (
    nodeId: string,
    data: CreateResourceDto,
    file?: File
  ): Promise<Resource> => {
    const formData = new FormData();
    formData.append('title', data.title);
    if (data.description) formData.append('description', data.description);
    if (data.tags) formData.append('tags', JSON.stringify(data.tags));
    if (file) formData.append('file', file);

    const response = await apiClient.post<{ data: Resource }>(`/resources/nodes/${nodeId}/resources`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  update: async (id: string, data: UpdateResourceDto): Promise<Resource> => {
    const response = await apiClient.put<{ data: Resource }>(`/resources/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/resources/${id}`);
  },

  download: async (id: string): Promise<any> => {
    const response = await apiClient.post<{ data: any }>(`/resources/${id}/download`);
    return response.data.data;
  },

  downloadFile: async (fileId: string): Promise<Blob> => {
    const response = await apiClient.get(`/resources/files/${fileId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  toggleFavorite: async (id: string): Promise<any> => {
    const response = await apiClient.post<{ data: any }>(`/resources/${id}/favorite`);
    return response.data.data;
  },
};

export const commentsService = {
  getByResource: async (
    resourceId: string,
    page = 1,
    limit = 20
  ): Promise<ResourceComment[]> => {
    const response = await apiClient.get<ResourceComment[]>(`/resources/${resourceId}/comments`, {
      params: { page, limit },
    });
    return response.data;
  },

  add: async (resourceId: string, data: AddCommentDto): Promise<ResourceComment> => {
    const response = await apiClient.post<ResourceComment>(`/resources/${resourceId}/comments`, data);
    return response.data;
  },
};

export const reviewsService = {
  add: async (resourceId: string, data: AddReviewDto): Promise<ResourceReview> => {
    const response = await apiClient.post<ResourceReview>(`/resources/${resourceId}/reviews`, data);
    return response.data;
  },
};

export const categoriesService = {
   getAll: async (): Promise<Category[]> => {
     const response = await apiClient.get<{ data: Category[] }>('/resources/categories');
     return response.data.data;
   },

  getTree: async (): Promise<Category[]> => {
    const response = await apiClient.get<{ data: Category[] }>('/resources/categories/tree');
    return response.data.data;
  },

  create: async (data: CreateCategoryDto): Promise<Category> => {
    const response = await apiClient.post<{ data: Category }>('/resources/categories', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateCategoryDto): Promise<Category> => {
    const response = await apiClient.put<{ data: Category }>(`/resources/categories/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/resources/categories/${id}`);
  },
};