export interface OrganizationNode {
  org_node_id: string;
  node_name: string;
  description?: string;
  node_type: 'organization' | 'division' | 'sector' | 'team' | 'position';
  parent_node_id?: string;
  path?: string;
  level: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  children?: OrganizationNode[];
  parent?: {
    org_node_id: string;
    node_name: string;
    node_type: string;
    level: number;
    is_active: boolean;
    created_at: string;
  };
  positions?: Position[];
}

export interface Position {
  position_id: string;
  title: string;
  description?: string;
  node_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserNode {
  user_node_id: string;
  user_id: string;
  node_id: string;
  position_id?: string;
  joined_at: string;
  user?: {
    user_id: string;
    username: string;
    first_name?: string;
    last_name?: string;
    email: string;
  };
}

export interface CreateOrgNodeDto {
  name: string;
  description?: string;
  node_type: 'organization' | 'department' | 'team' | 'position';
  parent_id?: string;
}

export interface UpdateOrgNodeDto {
  name?: string;
  description?: string;
  is_active?: boolean;
}

export interface MoveOrgNodeDto {
  new_parent_id: string;
}

export interface CreatePositionDto {
  title: string;
  description?: string;
  node_id: string;
}

export interface UpdatePositionDto {
  title?: string;
  description?: string;
  is_active?: boolean;
}

export interface AssignUsersToNodeDto {
  user_ids: string[];
  position_id?: string;
}

export interface OrganizationStats {
  total_nodes: number;
  total_departments: number;
  total_teams: number;
  total_positions: number;
  total_users: number;
}