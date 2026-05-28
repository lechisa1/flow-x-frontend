import { BackendRole } from '../../api/types/role.types';

export interface RoleRecord {
  id: string;
  name: string;
  description: string;
}

export const transformBackendRole = (backendRole: BackendRole): RoleRecord => ({
  id: backendRole.role_id,
  name: backendRole.role_name,
  description: backendRole.description || '',
});

export const mockRoles: RoleRecord[] = [
  { id: '1', name: 'Super Admin', description: 'Super Admin role with full access' },
  { id: '2', name: 'Director', description: 'Director role with full access' },
  { id: '3', name: 'Communication Director', description: 'Communication Director role with full access' },
  { id: '4', name: 'Deputy Director', description: 'Deputy Director role with full access' },
];