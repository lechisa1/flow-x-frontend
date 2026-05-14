import { Contact, FileItem } from '../../../types/chattypes';


export const INITIAL_CONTACTS: Contact[] = [
  { 
    id: '1', 
    name: 'All Experts', 
    type: 'group', 
    memberCount: 400, 
    avatar: '/icons/flowx_logo.svg' 
  },
  { 
    id: '2', 
    name: 'Project Alpha Team', 
    type: 'group', 
    memberCount: 15, 
    avatar: '/icons/flowx_logo.svg' 
  },
  { 
    id: '3', 
    name: 'Solomon Abebe', 
    type: 'individual', 
    role: 'Director', 
    avatar: '/icons/profile_icon.svg' 
  },
  { 
    id: '4', 
    name: 'Eshetu Lema', 
    type: 'individual', 
    role: 'Expert', 
    avatar: '/icons/profile_icon.svg' 
  },
  { 
    id: '5', 
    name: 'Chefona Temesgen', 
    type: 'individual', 
    role: 'Expert', 
    avatar: '/icons/profile_icon.svg' 
  },
  { 
    id: '6', 
    name: 'Frontend Guild', 
    type: 'group', 
    memberCount: 12, 
    avatar: '/icons/flowx_logo.svg' 
  },
  { 
    id: '7', 
    name: 'Abeba Yohannes', 
    type: 'individual', 
    role: 'Senior Developer', 
    avatar: '/icons/profile_icon.svg' 
  },
  { 
    id: '8', 
    name: 'Kebede Michael', 
    type: 'individual', 
    role: 'UI/UX Designer', 
    avatar: '/icons/profile_icon.svg' 
  },
  { 
    id: '9', 
    name: 'QA & Testing Unit', 
    type: 'group', 
    memberCount: 8, 
    avatar: '/icons/flowx_logo.svg' 
  },
  { 
    id: '10', 
    name: 'Sara Tesfaye', 
    type: 'individual', 
    role: 'Project Manager', 
    avatar: '/icons/profile_icon.svg' 
  },
];

export interface FileRecord {
  id: string | number;
  name: string;
  type: string;
}
export const INITIAL_FILES: FileItem[] = [
  { id: 'f1', name: 'Concept Note.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: '1.2 MB', url: '#' },
  { id: 'f2', name: 'File 01.pdf', type: 'application/pdf', size: '850 KB', url: '#' },
  { id: 'f3', name: 'Proposal.docx', type: 'application/msword', size: '2.4 MB', url: '#' },
  { id: 'f4', name: 'System structure.pdf', type: 'application/pdf', size: '4.1 MB', url: '#' },
  { id: 'f5', name: 'Process visualization.png', type: 'image/png', size: '3.2 MB', url: '#' },
  { id: 'f6', name: 'Technical Roadmap.xlsx', type: 'application/vnd.ms-excel', size: '1.1 MB', url: '#' },
  { id: 'f7', name: 'Figma Mockups v2.zip', type: 'application/zip', size: '15.4 MB', url: '#' },
  { id: 'f8', name: 'User Interview.txt', type: 'text/plain', size: '12 KB', url: '#' },
  { id: 'f9', name: 'Deployment Guide.pdf', type: 'application/pdf', size: '920 KB', url: '#' },
  { id: 'f10', name: 'Project Logo.svg', type: 'image/svg+xml', size: '45 KB', url: '#' },
];