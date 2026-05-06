export interface Contact {
  id: string;
  name: string;
  type: 'group' | 'individual';
  subtitle?: string;
  role?: 'Director' | 'Expert' | 'Admin' | 'Manager';
  roleColor?: string;
  lastMessage: string;
  time: string;
  avatar?: string;
  memberCount?: number; // Added this optional property
}

export interface UserStats {
  label: string;
  value: string;
  trend: string;
  icon: 'clock' | 'users' | 'briefcase' | 'activity';
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  avatar?: string;
}