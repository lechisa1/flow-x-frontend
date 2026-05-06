export interface RoleRecord {
  id: number;
  name: string;
  description: string;
}

export const mockRoles: RoleRecord[] = [
  { id: 1, name: "Super Admin", description: "Super Admin role with full access" },
  { id: 2, name: "Director", description: "Director role with full access" },
  { id: 3, name: "Communication Director", description: "Communication Director role with full access" },
  { id: 4, name: "Deputy Director", description: "Communication Director role with full access" },
];