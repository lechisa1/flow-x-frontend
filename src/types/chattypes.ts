export type AccessStatus = 'locked' | 'pending' | 'granted' | 'denied';

export interface Reaction {
  emoji: string;
  count: number;
userIds: string[]; // This property is missing in your code

}

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
}

export interface Message {
  id: string;
  text?: string;
  voiceUrl?: string; 
  duration?: string; 
  isMe: boolean;
  timestamp: string;
  avatar: string; 
  reactions: Reaction[];
  file?: FileItem;
  replyToId?: string; 
  isRead: boolean;          // Add this line
}

export interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group';
  role?: string;
  avatar?: string;
  status?: 'Active' | 'Inactive' | 'Pending';
  memberCount?: number;
  department?: string;
  email?: string;
  phone?: string;
  unreadCount?: number;
  members?: Contact[]; 
}