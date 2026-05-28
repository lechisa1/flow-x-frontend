export interface Resource {
  resource_id: string;
  title: string;
  description?: string;
  file_id: string;
  org_node_id?: string;
  category_ids?: string[];
  tags?: Tag[];
  is_featured: boolean;
  is_public: boolean;
  download_count: number;
  view_count: number;
  rating_avg: number;
  rating_count: number;
  created_by?: string;
  created_at: string;
  updated_at: string;
  file?: File;
  categories?: Category[];
  uploaded_by?: {
    user_id: string;
    full_name: string;
    email: string;
    profile_pic_url?: string | null;
  };
  uploaded_by_user_id?: string;
  org_node?: OrgNode;
  is_active?: boolean;
  is_favorite?: boolean;
  favorites?: any[];
  deleted_at?: string | null;
  version_number?: number;
  versions?: any[];
  comments?: any[];
  reviews?: any[];
}

export interface File {
  file_id: string;
  file_name: string;
  original_name: string;
  file_url: string;
  mime_type: string;
  file_extension: string;
  file_size: string;
  uploaded_by_user_id?: string;
  storage_provider?: string;
  is_public?: boolean;
  uploaded_at?: string;
}

export interface Tag {
  tag_id: string;
  tag_name: string;
  usage_count?: number;
  created_at?: string;
}

export interface OrgNode {
  org_node_id: string;
  node_name: string;
  node_type: string;
  parent_node_id?: string | null;
  level: number;
  is_active?: boolean;
  created_at?: string;
}

export interface Category {
  category_id: string;
  category_name: string;
  description?: string;
  parent_id?: string;
  is_active: boolean;
  icon?: string;
  color?: string | null;
  created_at?: string;
  sort_order?: number;
  children?: Category[];
}

export interface UpdateResourceDto {
  title?: string;
  description?: string;
  category_ids?: string[];
  tags?: string[];
  is_featured?: boolean;
  is_public?: boolean;
}

export interface CreateResourceDto {
  title: string;
  description?: string;
  org_node_id?: string;
  category_ids?: string[];
  tags?: string[];
  is_featured?: boolean;
}

export interface UpdateResourceDto {
  title?: string;
  description?: string;
  category_ids?: string[];
  tags?: string[];
  is_featured?: boolean;
  is_public?: boolean;
}

export interface ResourceFilterDto {
  search?: string;
  category_id?: string;
  org_node_id?: string;
  is_featured?: boolean;
  tags?: string[];
  page?: number;
  limit?: number;
}

export interface ResourceComment {
  comment_id: string;
  content: string;
  created_by: string;
  created_at: string;
  user?: {
    username: string;
    first_name?: string;
    last_name?: string;
  };
}

export interface AddCommentDto {
  content: string;
}

export interface ResourceReview {
  review_id: string;
  rating: number;
  comment?: string;
  created_by: string;
  created_at: string;
}

export interface AddReviewDto {
  rating: number;
  comment?: string;
}

export interface CreateCategoryDto {
  name: string;
  description?: string;
  parent_id?: string;
}

export interface UpdateCategoryDto {
  name?: string;
  description?: string;
}

export interface ResourceAnalytics {
  total_resources: number;
  total_downloads: number;
  popular_resources: Resource[];
}