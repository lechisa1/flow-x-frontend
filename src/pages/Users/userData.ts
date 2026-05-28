import { Contact } from '../../types/chattypes';
import { BackendUser } from '../../api/types/user.types';

export const AVAILABLE_ROLES = [
  'Director',
  'Expert',
  'Frontend Developer',
  'Backend Developer',
  'Designer',
  'Project Manager'
] as const;

export interface UserRecord extends Contact {
  phone: string;
  permissions: string[];
  assignedRoles: string[];
  status: 'Active' | 'Inactive' | 'Pending';
  userType?: string;
  department?: string;
  email?: string;
  lastLogin?: string | null;
}

export const transformBackendUser = (backendUser: BackendUser): UserRecord => ({
  id: backendUser.user_id,
  name: backendUser.full_name,
  type: 'individual',
  role: backendUser.assigned_roles[0]?.role.role_name || 'User',
  email: backendUser.email,
  phone: backendUser.phone || '',
  avatar: backendUser.profile_pic_url || `https://i.pravatar.cc/150?u=${backendUser.user_id}`,
  department: backendUser.org_node?.node_name,
  assignedRoles: backendUser.assigned_roles.map(ar => ar.role.role_name),
  permissions: [],
  status: backendUser.is_active ? 'Active' : 'Inactive',
  lastLogin: backendUser.last_login,
});

export const mockUsers: UserRecord[] = [];

// Mock data for backward compatibility
export const USER_DATA: UserRecord[] = [
  {
    id: 'u1',
    name: 'Solomon Abebe',
    type: 'individual',
    role: 'Director',
    email: 'SolomonAbebe.aii@gov.et',
    phone: '+251-911-223-344',
    avatar: 'https://i.pravatar.cc/150?u=solomon',
    department: 'Research dep.',
    assignedRoles: ['Director'],
    permissions: ['Create', 'Edit', 'Delete'],
    status: 'Active',
  },
  {
    id: 'u2',
    name: 'Dr. Hana',
    type: 'individual',
    role: 'Expert',
    email: 'hana.dr@gov.et',
    phone: '+251-922-334-455',
    avatar: 'https://i.pravatar.cc/150?u=hana',
    department: 'Innovation dep.',
    assignedRoles: ['Expert'],
    permissions: ['Create', 'Edit'],
    status: 'Active',
  },
  {
    id: 'u3',
    name: 'Eshetu Lema',
    type: 'individual',
    role: 'Expert',
    email: 'eshetu.lema@gov.et',
    phone: '+251-933-445-566',
    avatar: 'https://i.pravatar.cc/150?u=eshetu',
    department: 'Research dep.',
    assignedRoles: ['Expert'],
    permissions: ['Create'],
    status: 'Active',
  },
  {
    id: 'u4',
    name: 'Chefona Temesgen',
    type: 'individual',
    role: 'Expert',
    email: 'chefona.t@gov.et',
    phone: '+251-944-556-677',
    avatar: 'https://i.pravatar.cc/150?u=chefona',
    department: 'Development dep.',
    assignedRoles: ['Expert', 'Frontend Developer'],
    permissions: ['Create', 'Edit'],
    status: 'Pending',
  },
  {
    id: 'u5',
    name: 'Abebe Bikila',
    type: 'individual',
    role: 'Designer',
    email: 'abebe.b@gov.et',
    phone: '+251-955-667-788',
    avatar: 'https://i.pravatar.cc/150?u=abebe',
    department: 'UI/UX Team',
    assignedRoles: ['Designer'],
    permissions: ['Create', 'Edit'],
    status: 'Inactive',
  },
];

export const EXPERTS_ONLY = USER_DATA.filter((user) => user.role === 'Expert');

export const findUserByEmail = (email: string) =>
  USER_DATA.find((user) => user.email?.toLowerCase() === email.toLowerCase());

export const findUserById = (id: string) => USER_DATA.find((user) => user.id === id);