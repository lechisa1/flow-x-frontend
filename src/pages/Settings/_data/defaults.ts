import type { ComponentType } from 'react'
import { Mail, MessageSquarePlus, Video } from 'lucide-react'

export type PermissionItem = {
  id: string
  title: string
  desc: string
  status: string
  granted: boolean
}

export type ChannelItem = {
  id: string
  title: string
  desc: string
  enabled: boolean
  icon: ComponentType<{ className?: string; size?: number }>
}

export type NotificationTypeItem = {
  id: string
  title: string
  desc: string
  enabled: boolean
}

export const defaultPermissions: PermissionItem[] = [
  {
    id: 'start-conversations',
    title: 'Start Conversations',
    desc: 'Ability to initiate chats with users',
    status: 'Granted',
    granted: true,
  },
  {
    id: 'approve-chat-requests',
    title: 'Approve Chat Requests',
    desc: 'Approve user requests before messaging starts',
    status: 'Restricted',
    granted: false,
  },
  {
    id: 'delete-messages',
    title: 'Delete Messages',
    desc: 'Remove inappropriate or unwanted messages',
    status: 'Granted',
    granted: true,
  },
  {
    id: 'create-tasks',
    title: 'Create Tasks',
    desc: 'Create and assign new tasks',
    status: 'Granted',
    granted: true,
  },
  {
    id: 'edit-tasks',
    title: 'Edit Tasks',
    desc: 'Modify task details and deadlines',
    status: 'Granted',
    granted: true,
  },
  {
    id: 'delete-tasks',
    title: 'Delete Tasks',
    desc: 'Remove tasks from the system',
    status: 'Restricted',
    granted: false,
  },
  {
    id: 'view-all-tasks',
    title: 'View All Tasks',
    desc: 'Access all project tasks',
    status: 'Restricted',
    granted: false,
  },
  {
    id: 'assign-tasks',
    title: 'Assign Tasks',
    desc: 'Assign tasks to team members or experts',
    status: 'Granted',
    granted: true,
  },
  {
    id: 'change-task-status',
    title: 'Change Task Status',
    desc: 'Update progress such as Pending, Ongoing, Completed',
    status: 'Granted',
    granted: true,
  },
]

export const defaultChannels: ChannelItem[] = [
  {
    id: 'email-notifications',
    title: 'Email Notifications',
    desc: 'Receive updates via email',
    enabled: true,
    icon: Mail,
  },
  {
    id: 'message-notifications',
    title: 'Message',
    desc: 'Receive updates on new incoming Messages',
    enabled: false,
    icon: MessageSquarePlus,
  },
  {
    id: 'video-call-notifications',
    title: 'Video Call',
    desc: 'Receive updates Video Call',
    enabled: false,
    icon: Video,
  },
]

export const defaultTypes: NotificationTypeItem[] = [
  {
    id: 'new-tasks-assigned',
    title: 'New tasks Assigned',
    desc: 'When task is assigned to you',
    enabled: true,
  },
  {
    id: 'status-updates',
    title: 'Status Updates',
    desc: 'When Task status changes',
    enabled: true,
  },
  {
    id: 'forum-posted',
    title: 'Forum Posted',
    desc: 'When posts are Published',
    enabled: true,
  },
  {
    id: 'weekly-reports',
    title: 'Weekly Reports',
    desc: 'Summary of your activity and pending tasks',
    enabled: true,
  },
  {
    id: 'system-announcements',
    title: 'System Announcements',
    desc: 'Important system updates and news',
    enabled: true,
  },
]
