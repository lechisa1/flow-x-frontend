export interface Priority {
  priority_id: string;
  name: string;
  level: string;
  priority_level: 'critical' | 'high' | 'medium' | 'low';
  color: string;
  color_code: string;
  is_default: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreatePriorityDto {
  name: string;
  description?: string;
  level: number;
  color: string;
}

export interface UpdatePriorityDto {
  name?: string;
  description?: string;
  level?: number;
  color?: string;
  is_active?: boolean;
}

export interface PriorityUsage {
  priority_id: string;
  name: string;
  task_count: number;
}

export interface PriorityAnalytics {
  total_priorities: number;
  average_tasks_per_priority: number;
  priority_distribution: PriorityUsage[];
}

export interface BulkPriorityUpdateDto {
  updates: { priority_id: string; level: number; name?: string }[];
}

export interface PriorityStats {
  total: number;
  active: number;
  default: number;
}