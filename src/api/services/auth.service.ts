import apiClient from '../client';
import {
  User,
  CreateUserDto,
  UpdateUserDto,
  UsersQueryDto,
  PaginatedResponse,
  LoginCredentials,
  AuthResponse,
  BackendUser,
} from '../types/user.types';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    console.log('Auth service login attempt:', credentials);
    try {
      const response = await apiClient.post<{ data: AuthResponse }>('/auth/login', credentials);
      console.log('Auth service login response:', response.data);
      const authData = response.data.data;
      if (authData.access_token) {
        localStorage.setItem('token', authData.access_token);
      }
      return authData;
    } catch (error) {
      console.error('Auth service login error:', error);
      throw error;
    }
  },

  register: async (data: CreateUserDto): Promise<AuthResponse> => {
    const response = await apiClient.post<{ data: AuthResponse }>('/auth/register', data);
    const authData = response.data.data;
    if (authData.access_token) {
      localStorage.setItem('token', authData.access_token);
    }
    return authData;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('token');
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await apiClient.post<{ data: AuthResponse }>('/auth/refresh');
    const authData = response.data.data;
    if (authData.access_token) {
      localStorage.setItem('token', authData.access_token);
    }
    return authData;
  },

  forgotPassword: async (email: string): Promise<void> => {
    await apiClient.post('/auth/forgot-password', { email });
  },

  resetPassword: async (token: string, password: string): Promise<void> => {
    await apiClient.post('/auth/reset-password', { token, password });
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/profile');
    return response.data;
  },

  updateProfile: async (data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.put<User>('/auth/profile', data);
    return response.data;
  },
};

export const usersService = {
  getAll: async (query?: UsersQueryDto): Promise<BackendUser[]> => {
    const response = await apiClient.get<{ data: BackendUser[] }>('/users', {
      params: query,
    });
    return response.data.data;
  },

  getById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  create: async (data: CreateUserDto): Promise<User> => {
    const response = await apiClient.post<User>('/users', data);
    return response.data;
  },

  update: async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.put<User>(`/users/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },

  assignRole: async (userId: string, roleId: string): Promise<User> => {
    const response = await apiClient.post<User>(`/users/${userId}/roles/${roleId}`);
    return response.data;
  },

  removeRole: async (userId: string, roleId: string): Promise<void> => {
    await apiClient.delete(`/users/${userId}/roles/${roleId}`);
  },
};