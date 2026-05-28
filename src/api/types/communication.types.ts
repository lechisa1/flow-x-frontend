export interface Conversation {
  conversation_id: string;
  title: string;
  conversation_type?: 'direct' | 'group' | 'node' | 'project';
  org_node_id?: string;
  org_node_name?: string;
  is_active: boolean;
  is_pinned?: boolean;
  created_at: string;
  updated_at?: string;
  participant_count?: number;
  participants?: ConversationParticipant[];
  last_message?: LastMessage;
  unread_count?: number;
}

export interface ConversationParticipant {
  user_id: string;
  full_name: string;
  email?: string;
  phone?: string;
  profile_pic_url?: string;
  joined_at: string;
  last_read_at?: string;
  is_admin?: boolean;
}

export interface Message {
  message_id: string;
  conversation_id: string;
  sender_user_id: string;
  sender_name: string;
  sender_email?: string;
  sender_profile_pic?: string;
  content_text: string;
  parent_message_id?: string;
  reply_count?: number;
  created_at: string;
  is_edited?: boolean;
  is_read?: boolean;
  reactions?: MessageReaction[];
  read_by?: MessageRead[];
  attachments?: {
    file_id: string;
    file_name: string;
    file_url: string;
  }[];
}

export interface MessageReaction {
  reaction_type: string;
  user_id: string;
  user_name: string;
}

export interface MessageRead {
  user_id: string;
  user_name: string;
  read_at: string;
}

export interface LastMessage {
  message_id: string;
  content_text: string;
  sent_at: string;
  sender_name: string;
  sender_id: string;
  is_read?: boolean;
}

export interface ChatRequest {
  request_id: string;
  from_user: {
    user_id: string;
    full_name: string;
    email: string;
    profile_pic_url?: string;
  };
  to_user: {
    user_id: string;
    full_name: string;
    email: string;
    profile_pic_url?: string;
  };
  status: 'pending' | 'accepted' | 'rejected' | 'blocked';
  message?: string;
  requested_at: string;
}

export interface CreateConversationDto {
  title: string;
  conversation_type: 'direct' | 'group' | 'node' | 'project';
  org_node_id?: string;
  participant_ids?: string[];
}

export interface SendMessageDto {
  content: string;
  parent_message_id?: string;
  attachment_ids?: string[];
}

export interface AddParticipantsDto {
  participant_ids: string[];
}

export interface SendChatRequestDto {
  to_user_id: string;
  message?: string;
}

export interface BlockUserDto {
  user_id: string;
  reason?: string;
}

export interface PaginationQueryDto {
  page?: number;
  limit?: number;
}