import type { Resource } from '../../../api/types/resource.types';

export type ResourceType = 'PDF' | 'CSV' | 'DOCX' | 'XLSX' | 'PPTX' | 'TXT' | 'PNG' | 'JPG';

export type SelectOption = {
  value: string;
  label: string;
};

export type ResourceEntry = {
   id: number;
   title: string;
   summary: string;
   size: string;
   author: string;
   updated: string;
   type: ResourceType;
   tags?: string;
   fileName?: string;
   fileUrl?: string;
   fileId?: string;
   resourceId?: string;
 };

// Map each resource type to the icon shown in the grid and details panel.
export const RESOURCE_ICON_PATHS: Record<ResourceType, string> = {
  PDF: '/icons/pdf_icon.svg',
  CSV: '/icons/csv_icon.svg',
  DOCX: '/icons/docx_icon.svg',
  XLSX: '/icons/csv_icon.svg',
  PPTX: '/icons/docx_icon.svg',
  TXT: '/icons/docx_icon.svg',
  PNG: '/icons/png_icon.svg.svg',
  JPG: '/icons/image_icon.svg.svg',
};

export const RESOURCE_TYPE_OPTIONS: Array<{ value: ResourceType | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'All types' },
  { value: 'PDF', label: 'PDF' },
  { value: 'CSV', label: 'CSV' },
  { value: 'DOCX', label: 'DOCX' },
  { value: 'XLSX', label: 'XLSX' },
  { value: 'PPTX', label: 'PPTX' },
  { value: 'TXT', label: 'TXT' },
  { value: 'PNG', label: 'PNG' },
  { value: 'JPG', label: 'JPG' },
];

// Options reused by the upload modal selects.
export const RESOURCE_CATEGORY_OPTIONS: SelectOption[] = [
  { value: 'policy', label: 'Policy Document' },
  { value: 'template', label: 'Template' },
  { value: 'guide', label: 'Guide' },
  { value: 'manual', label: 'Manual' },
];

export const RESOURCE_DIVISION_OPTIONS: SelectOption[] = [
  { value: 'hr', label: 'HR' },
  { value: 'finance', label: 'Finance' },
  { value: 'it', label: 'IT' },
  { value: 'operations', label: 'Operations' },
];

// Return the matching icon path, with PDF as the default fallback.
export function getResourceIconPath(type: ResourceType) {
  return RESOURCE_ICON_PATHS[type] ?? RESOURCE_ICON_PATHS.PDF;
}

// Infer the displayed file type from the uploaded file extension.
export function getResourceTypeFromFileName(fileName?: string | null): ResourceType {
  const extension = fileName?.split('.').pop()?.toLowerCase();

  if (extension === 'csv') return 'CSV';
  if (extension === 'xls' || extension === 'xlsx') return 'XLSX';
  if (extension === 'doc' || extension === 'docx') return 'DOCX';
  if (extension === 'ppt' || extension === 'pptx') return 'PPTX';
  if (extension === 'txt') return 'TXT';
  if (extension === 'png') return 'PNG';
  if (extension === 'jpg' || extension === 'jpeg') return 'JPG';
  return 'PDF';
}

// Keep file sizes readable even when the upload has no usable byte value.
export function formatFileSize(sizeInBytes?: number | string | null): string {
  if (!sizeInBytes) {
    return '2.4 MB';
  }

  const bytes = typeof sizeInBytes === 'string' ? parseInt(sizeInBytes, 10) : sizeInBytes;
  if (isNaN(bytes) || bytes <= 0) return '2.4 MB';

  const sizeInMb = bytes / (1024 * 1024);
  return `${sizeInMb.toFixed(1)} MB`;
}

// Build a new incremental ID for uploaded resources.
 export function nextResourceId(resources: ResourceEntry[]) {
   return resources.reduce((maxId, resource) => Math.max(maxId, resource.id), 0) + 1;
 }

// Transform backend Resource to frontend ResourceEntry
 export function transformBackendResource(resource: Resource): ResourceEntry {
  const fileSize = resource.file ? formatFileSize(parseInt(resource.file.file_size, 10)) : '2.4 MB';
  const fileExt = resource.file?.file_extension?.replace('.', '').toUpperCase() || resource.file?.original_name?.split('.').pop()?.toUpperCase() || 'PDF';
  
  const type = fileExt in RESOURCE_TYPE_OPTIONS_MAP 
    ? fileExt as ResourceType 
    : getResourceTypeFromFileName(resource.file?.original_name);

  // Get relative time from updated_at
  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  };

  return {
    id: Math.floor(Math.random() * 1000000),
    title: resource.title,
    summary: resource.description || '',
    size: fileSize,
    author: resource.uploaded_by?.full_name || resource.created_by || 'Unknown',
    updated: getTimeAgo(resource.updated_at),
    type: type,
    tags: resource.tags?.map(t => t.tag_name).join(', ') || undefined,
    fileName: resource.file?.original_name,
    fileUrl: resource.file?.file_url,
    fileId: resource.file_id,
    resourceId: resource.resource_id,
  };
}

 const RESOURCE_TYPE_OPTIONS_MAP: Record<string, boolean> = {
   PDF: true, CSV: true, DOCX: true, XLSX: true, PPTX: true, TXT: true, PNG: true, JPG: true,
 };

