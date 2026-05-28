export interface Permission {
  permission_id: string;
  name: string;
  description?: string;
  resource: string;
  action: string;
  is_system: boolean;
}

export interface PermissionsGrouped {
  [resource: string]: Permission[];
}

export interface PermissionsQueryDto {
  page?: number;
  limit?: number;
  search?: string;
}