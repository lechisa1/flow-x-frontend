export interface User {
  user_id: string;
  username: string;
  email: string;
  full_name?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  avatar_url?: string;
  profile_image?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  roles?: Array<{ id: string; name: string }>;
  permissions?: string[];
}

export interface BackendUser {
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  profile_pic_url: string | null;
  is_active: boolean;
  last_login: string | null;
  created_at: string;
  updated_at: string;
  org_node_id: string | null;
  token_version: number;
  is_node_head: boolean;
  assigned_roles: Array<{
    user_role_id: string;
    user_id: string;
    role_id: string;
    assigned_by: string | null;
    assigned_at: string;
    role: {
      role_id: string;
      role_name: string;
      description: string;
      created_at: string;
    };
  }>;
  org_node: {
    org_node_id: string;
    node_name: string;
    node_type: string;
    parent_node_id: string | null;
    level: number;
    is_active: boolean;
    created_at: string;
  } | null;
}

export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}

export interface UpdateUserDto {
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  is_active?: boolean;
}

export interface UsersQueryDto {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token?: string;
  token_type?: string;
  expires_in?: number;
  user: User;
}