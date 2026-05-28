export interface BackendRole {
  role_id: string;
  role_name: string;
  description?: string;
  is_system: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  user_count?: number;
}

export interface Role {
  role_id: string;
  name: string;
  description?: string;
  is_system: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  permissions?: Permission[];
  users?: UserRole[];
}

export interface UserRole {
  user_id: string;
  role_id: string;
  assigned_at: string;
  user?: {
    user_id: string;
    username: string;
    first_name?: string;
    last_name?: string;
    email: string;
  };
}

export interface Permission {
  permission_id: string;
  name: string;
  description?: string;
  resource: string;
  action: string;
  is_system: boolean;
}

export interface CreateRoleDto {
  name: string;
  description?: string;
  permission_ids?: string[];
}

export interface UpdateRoleDto {
  name?: string;
  description?: string;
}

export interface AssignPermissionDto {
  permission_ids: string[];
}

export interface RolesQueryDto {
  page?: number;
  limit?: number;
  search?: string;
}

export interface RoleStats {
  total_roles: number;
  active_roles: number;
  total_permissions: number;
}