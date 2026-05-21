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
export function formatFileSize(sizeInBytes?: number | null): string {
  if (!sizeInBytes || sizeInBytes <= 0) {
    return '2.4 MB';
  }

  const sizeInKb = sizeInBytes / 1024;
  if (sizeInKb < 1024) {
    return `${Math.max(0.1, sizeInKb / 1024).toFixed(1)} MB`;
  }

  return `${(sizeInKb / 1024).toFixed(1)} MB`;
}

// Build a new incremental ID for uploaded resources.
export function nextResourceId(resources: ResourceEntry[]) {
  return resources.reduce((maxId, resource) => Math.max(maxId, resource.id), 0) + 1;
}

