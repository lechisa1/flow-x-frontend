export type ReactionType = 'heart' | 'fire' | 'laugh' | 'thumbsup' | 'surprised' | 'sad';
export type AccessStatus = 'locked' | 'pending' | 'approved';

export interface Message {
  id: string;
  text: string;
  isMe: boolean;
  sender?: string;
  replyTo?: string;
  reactions: Record<ReactionType, string[]>; 
}

export interface Contact {
  id: string;
  name: string;
  type: 'individual' | 'group'; // Literal types
  role?: string;
  memberCount?: number;
  email?: string;
}

export interface FileItem {
  name: string;
  type: string;
  size?: string;
  url?: string;
}