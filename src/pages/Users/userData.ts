export interface UserRecord {
  id: number;
  name: string;
  phone: string;
  email: string;
  role: string;
  userType: string;
  department: string;
  assignedRoles: string[];
  permissions: string[];
}

export const AVAILABLE_ROLES = [
  "Team Leader", 
  "Director", 
  "Supervisor", 
  "Data Analyst", 
  "Quality Assurance", 
  "HR Manager"
];

export const mockUsers: UserRecord[] = Array.from({ length: 12 }, (_, i) => {
  const primaryRole = i % 2 === 0 ? "Data Analyst" : "Director";
  return {
    id: i + 1,
    name: i === 0 ? "Abebe Kebede" : i === 1 ? "Yared Atnafu" : `User ${i + 1}`,
    phone: `+251-91-${100 + i}-${4000 + i}`,
    email: `user${i + 1}@aii.gov.et`,
    role: primaryRole,
    userType: "Internal",
    department: i % 3 === 0 ? "IT" : "Management",
    assignedRoles: [primaryRole], // Synchronized with 'role'
    permissions: ["Create", "Edit"]
  };
});