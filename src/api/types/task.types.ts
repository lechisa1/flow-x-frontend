export interface UserBasic {
  user_id: string;
  full_name: string;
  email: string;
  profile_pic_url?: string | null;
}

export interface Assignment {
  assignment_id: string;
  task_id: string;
  user_id: string;
  assigned_by_user_id: string;
  assigned_at: string;
  assignment_status: 'assigned' | 'completed' | 'rejected';
  user: UserBasic;
}

export interface OrgNodeBasic {
  org_node_id: string;
  node_name: string;
  node_type: 'organization' | 'division' | 'sector' | 'team' | 'position';
  parent_node_id?: string | null;
  level: number;
  is_active: boolean;
  created_at: string;
}

export interface Task {
  task_id: string;
  title: string;
  description?: string;
  task_type?: string;
  priority?: string;
  status: TaskStatus;
  start_date?: string;
  due_date?: string;
  completed_at?: string | null;
  created_at: string;
  created_by?: string;
  updated_at: string;
  progress_percent?: number;
  priority_id?: string;
  priority_level?: 'critical' | 'high' | 'medium' | 'low';
  assigned_by_user_id?: string;
  source_org_node_id?: string;
  target_org_node_id?: string;
  is_cross_node?: boolean;
  assigned_by?: UserBasic;
  assignees?: UserBasic[];
  assignments?: Assignment[];
  updates?: TaskUpdate[];
  source_node?: OrgNodeBasic | null;
  target_node?: OrgNodeBasic | null;
}

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'on_hold';

export interface TaskType {
  task_type_id: string;
  name: string;
  description?: string;
  color: string;
  icon?: string;
}

export interface TaskUpdate {
  update_id: string;
  content: string;
  created_by: string;
  created_at: string;
}

export interface TaskFeedback {
  feedback_id: string;
  content: string;
  rating?: number;
  created_by: string;
  created_at: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  priority_id?: string;
  assignee_user_ids?: string[];
  due_date?: string;
  start_date?: string;
  tags?: string[];
  task_type_id?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: string;
  priority_id?: string;
  due_date?: string;
  tags?: string[];
}

export interface TaskFilterDto {
  status?: string;
  priority_id?: string;
  assigned_to?: string;
  created_by?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface AssignUsersDto {
  user_ids: string[];
}

export interface CreateTaskTypeDto {
  name: string;
  description?: string;
  color: string;
  icon?: string;
}

export interface CrossNodeRequest {
  request_id: string;
  title: string;
  description?: string;
  from_node_id: string;
  to_node_id: string;
  status: 'pending' | 'approved' | 'rejected';
  requested_by: string;
  created_at: string;
}

export interface CreateCrossNodeRequestDto {
  title: string;
  description?: string;
  to_node_id: string;
}

export interface ApproveRequestDto {
  status: 'approved' | 'rejected';
  comment?: string;
}

export interface CreateTaskFromRequestDto {
  title?: string;
  description?: string;
  priority_id?: string;
  due_date?: string;
}