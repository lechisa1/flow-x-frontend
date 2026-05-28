import apiClient from '../client';

export interface BackendCategory {
  category_id: string;
  category_name: string;
}

export interface BackendNotice {
  notice_id: string;
  title: string;
  content: string;
  category_id: string;
  notice_type: string;
  scheduled_publish_at: string | null;
  published_at: string | null;
  expires_at: string;
  created_at: string;
  updated_at: string;
  status: string;
  is_active: boolean;
  view_count: number;
  published_by: {
    user_id: string;
    full_name: string;
    email: string;
    profile_pic_url: string | null;
  };
  category: {
    category_id: string;
    category_name: string;
  };
  targets: Array<{
    target_id: string;
    org_node_id: string;
    role_id: string;
    target_type: string;
    org_node_name: string;
    role_name: string;
  }>;
  attachments: Array<{
    file_id: string;
    file_name: string;
    file_url: string;
    mime_type: string;
  }>;
  views: Array<{ view_id: string; notice_id: string; user_id: string; viewed_at: string }>;
  is_read: boolean;
}

export const noticesService = {
  getAll: async (): Promise<BackendNotice[]> => {
    const response = await apiClient.get<{ data: BackendNotice[] }>('/notices');
    return response.data.data;
  },

  getCategories: async (): Promise<BackendCategory[]> => {
    const response = await apiClient.get<{ data: BackendCategory[] }>('/notices/categories');
    return response.data.data;
  },

  getById: async (id: string): Promise<BackendNotice> => {
    const response = await apiClient.get<{ data: BackendNotice }>(`/notices/${id}`);
    return response.data.data;
  },

  create: async (data: {
    title: string;
    content: string;
    category_id: string;
    notice_type: string;
    scheduled_publish_at?: string | null;
    expires_at?: string | null;
    target_type: string;
    target_ids: string[];
    attachments?: File[];
  }): Promise<BackendNotice> => {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('content', data.content);
    formData.append('category_id', data.category_id);
    formData.append('notice_type', data.notice_type);
    formData.append('target_type', data.target_type);
    
    if (data.scheduled_publish_at) {
      formData.append('scheduled_publish_at', new Date(data.scheduled_publish_at).toISOString());
    } else {
      formData.append('scheduled_publish_at', '');
    }
    
    if (data.expires_at) {
      formData.append('expires_at', new Date(data.expires_at).toISOString());
    } else {
      formData.append('expires_at', '');
    }
    
    // Try sending as JSON string for targets array (Common backend format)
    formData.append('targets', JSON.stringify(data.target_ids.map(id => ({ org_node_id: id }))));
    
    (data.attachments || []).forEach((file) => {
      formData.append('attachments', file);
    });

    const response = await apiClient.post<{ data: BackendNotice }>('/notices', formData);
    return response.data.data;
  },

  update: async (id: string, data: Partial<{
    title: string;
    content: string;
    category_id: string;
    expires_at: string;
  }>): Promise<BackendNotice> => {
    const response = await apiClient.put<{ data: BackendNotice }>(`/notices/${id}`, data);
    return response.data.data;
  },

  publish: async (id: string): Promise<BackendNotice> => {
    const response = await apiClient.post<{ data: BackendNotice }>(`/notices/${id}/publish`);
    return response.data.data;
  },

  archive: async (id: string): Promise<BackendNotice> => {
    const response = await apiClient.post<{ data: BackendNotice }>(`/notices/${id}/archive`);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/notices/${id}`);
  },
};