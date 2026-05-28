import { Announcement } from '../_components/AnnouncementCard';
import { ManagerNotice } from '../_components/ManagerNoticeCard';
import { BackendNotice } from '../../../api/services/notices.service';

/* ─── Expert: My Notices ──────────────────────────────── */
export interface MyNotice {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  categoryId: string; // Added for filtering
  expiresAt: string;
  isActive?: boolean;
  views?: number;
  targets?: Array<{
    target_id: string;
    org_node_id: string;
    role_id: string;
    target_type: string;
    org_node_name: string;
    role_name: string;
  }>;
}

export const myNotices: MyNotice[] = [
  {
    id: '1',
    title: 'Team building offsite',
    description:
      'Outdoor activities are planned for Friday the 26th. Lunch will be fully provided by the organization. Join us for an exciting, full-day event packed with team challenges, collaborative problem-solving exercises, fun sports activities, and a relaxed group dinner. All departments are encouraged to attend and participate actively.',
    publishedAt: 'May 6, 2026, 09:39 AM',
    category: 'Event',
    categoryId: 'event-1',
    expiresAt: 'May 14, 2026, 09:39 AM',
    isActive: true,
    views: 11,
  },
  {
    id: '2',
    title: 'Cafeteria menu update',
    description:
      "New healthy bowls & salads are now available starting this May. We've added fully vegan options, fresh seasonal smoothies, and a rotating weekly special to the daily menu. The cafeteria will also be open 30 minutes earlier each morning to accommodate early arrivals.",
    publishedAt: 'May 5, 2026, 09:39 AM',
    category: 'Announcement',
    categoryId: 'announcement-1',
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
    categoryId: 'hr-1',
    expiresAt: 'May 20, 2026, 10:00 AM',
    views: 8,
  },
  {
    id: '4',
    title: 'Library Books Return Reminder',
    description:
      'All borrowed library books must be returned by December 18th. Late returns will incur a daily fine starting from the 19th. If you need a renewal or extension, please contact the librarian in person or via the internal portal before the deadline to avoid any penalty charges.',
    publishedAt: 'May 3, 2026, 08:00 AM',
    category: 'Library',
    categoryId: 'library-1',
    expiresAt: 'Dec 18, 2026, 08:00 AM',
    views: 5,
  },
];

/* ─── Transform backend notice to MyNotice ───────────────── */
export const transformNoticeToMyNotice = (notice: BackendNotice): MyNotice => ({
  id: notice.notice_id,
  title: notice.title,
  description: notice.content,
  publishedAt: notice.published_at ? new Date(notice.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) : '',
  category: notice.category?.category_name || '',
  categoryId: notice.category?.category_id || '',
  expiresAt: notice.expires_at ? new Date(notice.expires_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) : '',
  isActive: notice.is_active,
  views: notice.view_count,
  targets: notice.targets,
});

/* ─── Transform backend notice to Announcement ──────────── */
export const transformNoticeToAnnouncement = (notice: BackendNotice): Announcement => ({
  id: notice.notice_id,
  title: notice.title,
  description: notice.content,
  timeAgo: notice.published_at ? new Date(notice.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }) : '',
  publishedAt: notice.published_at ? new Date(notice.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) : '',
  author: notice.published_by?.full_name || '',
  expiresAt: notice.expires_at ? new Date(notice.expires_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) : '',
});

/* ─── Transform backend notice to ManagerNotice ───────────── */
export const transformNoticeToManagerNotice = (notice: BackendNotice): ManagerNotice => ({
  id: notice.notice_id,
  title: notice.title,
  description: notice.content,
  timeAgo: notice.published_at ? new Date(notice.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }) : '',
  date: notice.published_at ? new Date(notice.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) : '',
  category: notice.category?.category_name || '',
  isActive: notice.is_active,
  views: notice.view_count,
});

/* ─── Active Announcements (shared both views) ────────── */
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
