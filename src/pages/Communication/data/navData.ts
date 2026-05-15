export interface TeamOption {
  id: string;
  label: string;
}

export const TEAM_OPTIONS: TeamOption[] = [
  { id: 'search', label: 'Search Team' },
  { id: 'design', label: 'Design Team' },
  { id: 'development', label: 'Development Team' },
  { id: 'marketing', label: 'Marketing Team' },
];