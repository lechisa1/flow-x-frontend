import { Announcement } from '../_components/AnnouncementCard';
import { ManagerNotice } from '../_components/ManagerNoticeCard';

/* ─── Expert: My Notices ──────────────────────────────── */
export interface MyNotice {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  expiresAt: string;
  isActive?: boolean;
  views?: number;
}

export const myNotices: MyNotice[] = [
  {
    id: '1',
    title: 'Team building offsite',
    description:
      'Outdoor activities Friday 26th. Lunch provided. Join us for an exciting day of fun, food, and team collaboration.',
    publishedAt: 'May 6, 2026, 09:39 AM',
    category: 'Event',
    expiresAt: 'May 14, 2026, 09:39 AM',
    isActive: true,
    views: 11,
  },
  {
    id: '2',
    title: 'Cafeteria menu update',
    description:
      "New healthy bowls & salads, starting May. We've added vegan options and fresh smoothies to the daily menu.",
    publishedAt: 'May 5, 2026, 09:39 AM',
    category: 'Announcement',
    expiresAt: 'May 14, 2026, 09:39 AM',
    isActive: true,
    views: 11,
  },
  {
    id: '3',
    title: 'Security awareness training',
    description:
      'Mandatory cybersecurity training session scheduled for all staff. Covers phishing, password hygiene, and data protection.',
    publishedAt: 'May 4, 2026, 10:00 AM',
    category: 'HR',
    expiresAt: 'May 20, 2026, 10:00 AM',
    views: 8,
  },
  {
    id: '4',
    title: 'Library Books Return Reminder',
    description:
      'All borrowed library books must be returned by December 18th. Late returns will incur a fine. Contact the librarian for renewals.',
    publishedAt: 'May 3, 2026, 08:00 AM',
    category: 'Library',
    expiresAt: 'Dec 18, 2026, 08:00 AM',
    views: 5,
  },
];

/* ─── Active Announcements (shared both views) ───────── */
export const activeAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Team building offsite',
    description:
      'Outdoor activities Friday 26th. Lunch provided. Please be aware of that. Any how the system will be back to service as soon as possible. In the mean time you can use the old version of the system. We appology for any inconvenience caused.',
    timeAgo: '2 hours ago',
    publishedAt: 'May 4, 2026, 12:04 PM',
    author: 'Emma Clarke',
    expiresAt: 'May 14, 2026, 12:04 PM',
  },
  {
    id: '2',
    title: 'Cafeteria menu update',
    description: 'New healthy bowls & salads, starting May.',
    timeAgo: '2 hours ago',
    publishedAt: 'May 5, 2026, 12:04 PM',
    author: 'Emma Clarke',
    expiresAt: 'May 14, 2026, 12:04 PM',
  },
  {
    id: '3',
    title: 'System Maintenance Scheduled',
    description:
      'The research database will undergo maintenance on May 20th from 10:00 PM to 2:00 AM. Please save your work beforehand. And Also we will release a new version of the system so please be aware of that. Any how the system will be back to service as soon as possible. In the mean time you can use the old version of the system. We appology for any inconvenience caused. Thank you for your understanding.',
    timeAgo: '5 hours ago',
    publishedAt: 'May 6, 2026, 9:00 AM',
    author: 'IT Department',
    expiresAt: 'May 20, 2026, 9:00 AM',
  },
  {
    id: '4',
    title: 'Conference Registration Open',
    description:
      'Registration for the International Research Conference 2026 is now open. Early bird deadline is June 1st.',
    timeAgo: '1 day ago',
    publishedAt: 'May 7, 2026, 10:00 AM',
    author: 'Conference Committee',
    expiresAt: 'Jun 1, 2026, 11:59 PM',
  },
  {
    id: '5',
    title: 'Library Hours Extended',
    description:
      'The research library will now be open on weekends from 9:00 AM to 5:00 PM starting this Saturday.',
    timeAgo: '2 days ago',
    publishedAt: 'May 8, 2026, 8:30 AM',
    author: 'Library Services',
    expiresAt: 'Jun 30, 2026, 5:00 PM',
  },
];

/* ─── Manager Notices ────────────────────────────────── */
export const managerNotices: ManagerNotice[] = [
  {
    id: '1',
    title: 'Team building offsite',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 19, 11:12 AM',
    category: 'Event',
  },
  {
    id: '2',
    title: 'Library Books Return Reminder',
    description:
      'This is a reminder that all borrowed library books must be returned by December 18th. Late returns will incur a fine. Contact the librarian for renewals.',
    timeAgo: '2 hours ago',
    date: 'Apr 17, 11:12 AM',
    category: 'HR',
    isActive: true,
    views: 11,
  },
  {
    id: '3',
    title: 'Security awareness training',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 17, 11:12 AM',
    category: 'HR',
  },
  {
    id: '4',
    title: 'Cafeteria menu update',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 18, 11:12 AM',
    category: 'Announcement',
  },
  {
    id: '5',
    title: 'Cafeteria menu update',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 18, 11:12 AM',
    category: 'Announcement',
  },
  {
    id: '6',
    title: 'Team building offsite',
    description:
      'All staff are kindly requested to adhere to the lunch schedule and return to work on time to ensure smooth daily operations.',
    timeAgo: '2 hours ago',
    date: 'Apr 19, 11:12 AM',
    category: 'Event',
  },
];

export const FILTER_OPTIONS = ['All', 'Event', 'HR', 'Announcement', 'IT', 'Safety', 'Library'];
