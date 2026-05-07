import type { BaseDataKey } from './baseDataConfig';

export type BaseDataRecord = {
  id: number;
  title: string;
  description: string;
  status: 'Active' | 'Inactive';
  contactPerson?: string;
  email?: string;
  phone?: string;
};

const departmentMock: BaseDataRecord[] = [
  {
    id: 1,
    title: 'System Development',
    description: 'Core system development department',
    status: 'Active',
    contactPerson: 'Samson Abebe',
    email: 'samson.abebe@aii.gov.et',
    phone: '+251-xx-xxx-xxxx',
  },
  {
    id: 2,
    title: 'Machine learning',
    description: 'AI and ML research & delivery',
    status: 'Active',
    contactPerson: 'Abebe Kefema',
    email: 'kefema.abebe@aii.gov.et',
    phone: '+251-xx-xxx-xxxx',
  },
];

const simpleMock = (prefix: string): BaseDataRecord[] => [
  { id: 1, title: `${prefix} One`, description: `Default ${prefix.toLowerCase()} description`, status: 'Active' },
  { id: 2, title: `${prefix} Two`, description: `Default ${prefix.toLowerCase()} description`, status: 'Active' },
  { id: 3, title: `${prefix} Three`, description: `Default ${prefix.toLowerCase()} description`, status: 'Inactive' },
  { id: 4, title: `${prefix} Four`, description: `Default ${prefix.toLowerCase()} description`, status: 'Active' },
  { id: 5, title: `${prefix} Five`, description: `Default ${prefix.toLowerCase()} description`, status: 'Active' },
  { id: 6, title: `${prefix} Six`, description: `Default ${prefix.toLowerCase()} description`, status: 'Active' },
  { id: 7, title: `${prefix} Seven`, description: `Default ${prefix.toLowerCase()} description`, status: 'Inactive' },
];

export const BASE_DATA_MOCK: Record<BaseDataKey, BaseDataRecord[]> = {
  departments: departmentMock,
  'user-types': simpleMock('User Type'),
  'priority-types': simpleMock('Priority'),
  'resource-types': simpleMock('Resource Type'),
  'task-categories': simpleMock('Task Category'),
};

