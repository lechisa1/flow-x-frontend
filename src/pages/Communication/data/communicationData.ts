import { Contact } from '../../../types/chattypes';

export const SIDEBAR_CONTACTS: Contact[] = [
   { 
    id: '1', 
    name: 'All Experts', 
    type: 'group', 
    memberCount: 400, 
    avatar: '/icons/pro1.svg' 
  },
  { 
    id: '2', 
    name: 'Project Alpha Team', 
    type: 'group', 
    memberCount: 15, 
    avatar: '/icons/pro2.svg' 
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
    avatar: '/icons/pro1.svg' 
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
    avatar: '/icons/pro2.svg' 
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

export const INITIAL_FILES: FileRecord[] = [
  { id: 1, name: 'Noncept Note.docx', type: 'document' },
  { id: 2, name: 'File 01.pdf', type: 'document' },
  { id: 3, name: 'Proposal.docx', type: 'document' },
  { id: 4, name: 'System structure and design.docx', type: 'document' },
  { id: 5, name: 'Process visualization.png', type: 'image' },
  { id: 6, name: 'File 01.png', type: 'image' },
];