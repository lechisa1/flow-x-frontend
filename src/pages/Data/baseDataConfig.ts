import { Database, Users, ShieldCheck, Workflow, Layers, type LucideIcon } from 'lucide-react';

export type BaseDataKey = 'departments' | 'user-types' | 'priority-types' | 'resource-types' | 'task-categories';

export type BaseDataConfig = {
  key: BaseDataKey;
  name: string;
  description: string;
  Icon: LucideIcon;
  viewLabel: string;
  addButtonLabel: string;
  modalTitle: string;
  modalPrimaryLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
};

export const BASE_DATA_CONFIG: BaseDataConfig[] = [
  {
    key: 'departments',
    name: 'Departments',
    description: 'This is the place to Manage Departments/Divisions',
    Icon: Database,
    viewLabel: 'View',
    addButtonLabel: 'Add Department',
    modalTitle: 'Add New Department/Division',
    modalPrimaryLabel: 'Create Organization',
    searchPlaceholder: 'Search for Department',
    filterLabel: 'department Name',
  },
  {
    key: 'user-types',
    name: 'User Type',
    description: 'This is the place to Manage User Types',
    Icon: Users,
    viewLabel: 'View',
    addButtonLabel: 'Add User Type',
    modalTitle: 'Add New User Type',
    modalPrimaryLabel: 'Create User Type',
    searchPlaceholder: 'Search for User Type',
    filterLabel: 'user type',
  },
  {
    key: 'priority-types',
    name: 'Priority Management',
    description: 'This is the place to Manage Priority Types',
    Icon: ShieldCheck,
    viewLabel: 'View',
    addButtonLabel: 'Add Priority Type',
    modalTitle: 'Add New Priority Type',
    modalPrimaryLabel: 'Create Priority Type',
    searchPlaceholder: 'Search for Priority',
    filterLabel: 'priority',
  },
  {
    key: 'resource-types',
    name: 'Resource Type',
    description: 'This is the place to Manage Resource Type',
    Icon: Layers,
    viewLabel: 'View',
    addButtonLabel: 'Add Resource Type',
    modalTitle: 'Add New Resource Type',
    modalPrimaryLabel: 'Create Resource Type',
    searchPlaceholder: 'Search for Resource Type',
    filterLabel: 'resource type',
  },
  {
    key: 'task-categories',
    name: 'Task Category',
    description: 'This is the place to Manage Task Categories',
    Icon: Workflow,
    viewLabel: 'View',
    addButtonLabel: 'Add Task Category',
    modalTitle: 'Add New Task Category',
    modalPrimaryLabel: 'Create Category',
    searchPlaceholder: 'Search for Task Category',
    filterLabel: 'task category',
  },
];

export function getBaseDataConfig(key: string) {
  return BASE_DATA_CONFIG.find((c) => c.key === key);
}

