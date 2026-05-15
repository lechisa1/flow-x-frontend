import { Message } from '../types/chattypes';

export const DEPARTMENTS: string[] = [
  'All Departments',
  'Research dep.',
  'Design Team',
  'Development',
  'Marketing',
  'Operations'
];

export const mockMessages: Message[] = [
  {
    id: 'm1',
    text: "Hello! I've reviewed the latest project requirements. Do you have the updated wireframes for the dashboard?",
    isMe: false,
    isRead: true,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=hana',
    reactions: []
  },
  {
    id: 'm2',
    text: "Hi! Yes, I just finished them. Sending the file over now for your feedback. Let me know if you need any changes.",
    isMe: true,
    isRead: true,
    timestamp: new Date(Date.now() - 3000000).toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=solomon',
    reactions: [{ emoji: '👍', count: 1, userIds: ['u2'] }]
  },
  {
    id: 'm3',
    text: 'Project update is ready.',
    isMe: false,
    isRead: false,
    timestamp: new Date().toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=hana',
    reactions: [{ emoji: '🚀', count: 3, userIds: ['u1', 'u3', 'u4'] }]
  }
];