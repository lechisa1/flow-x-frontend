import apiClient from '../client';
import {
  Conversation,
  Message,
  ChatRequest,
  CreateConversationDto,
  SendMessageDto,
  AddParticipantsDto,
  SendChatRequestDto,
  BlockUserDto,
  PaginationQueryDto,
} from '../types/communication.types';

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const conversationsService = {
  create: async (data: CreateConversationDto): Promise<Conversation> => {
    const response = await apiClient.post<Conversation>('/communication/conversations', data);
    return response.data;
  },

  getAll: async (pagination?: PaginationQueryDto): Promise<Conversation[]> => {
    const response = await apiClient.get<PaginatedResponse<Conversation>>('/communication/conversations', {
      params: pagination,
    });
    return response.data.data;
  },

  getById: async (id: string): Promise<Conversation> => {
    const response = await apiClient.get<Conversation>(`/communication/conversations/${id}`);
    return response.data;
  },

  getMessages: async (
    conversationId: string,
    pagination?: PaginationQueryDto
  ): Promise<PaginatedResponse<Message>> => {
    const response = await apiClient.get<PaginatedResponse<Message>>(
      `/communication/conversations/${conversationId}/messages`,
      { params: pagination }
    );
    return response.data;
  },

  sendMessage: async (
    conversationId: string,
    data: SendMessageDto,
    files?: File[]
  ): Promise<Message> => {
    const formData = new FormData();
    formData.append('content', data.content);
    if (data.parent_message_id) formData.append('parent_message_id', data.parent_message_id);
    if (files) {
      files.forEach((file) => formData.append('files', file));
    }

    const response = await apiClient.post<Message>(
      `/communication/conversations/${conversationId}/messages`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data;
  },

  addParticipants: async (
    conversationId: string,
    data: AddParticipantsDto
  ): Promise<Conversation> => {
    const response = await apiClient.post<Conversation>(
      `/communication/conversations/${conversationId}/participants`,
      data
    );
    return response.data;
  },

  removeParticipant: async (
    conversationId: string,
    userId: string
  ): Promise<Conversation> => {
    const response = await apiClient.delete<Conversation>(
      `/communication/conversations/${conversationId}/participants/${userId}`
    );
    return response.data;
  },

  pin: async (conversationId: string): Promise<Conversation> => {
    const response = await apiClient.post<Conversation>(
      `/communication/conversations/${conversationId}/pin`
    );
    return response.data;
  },

  unpin: async (conversationId: string): Promise<Conversation> => {
    const response = await apiClient.delete<Conversation>(
      `/communication/conversations/${conversationId}/pin`
    );
    return response.data;
  },

  reply: async (
    conversationId: string,
    messageId: string,
    content: string
  ): Promise<Message> => {
    const response = await apiClient.post<Message>(
      `/communication/conversations/${conversationId}/messages/${messageId}/reply`,
      { content }
    );
    return response.data;
  },

  getThread: async (messageId: string): Promise<any> => {
    const response = await apiClient.get(`/communication/messages/${messageId}/thread`);
    return response.data;
  },
};

export const messagesService = {
  reply: async (
    conversationId: string,
    messageId: string,
    content: string
  ): Promise<Message> => {
    const response = await apiClient.post<Message>(
      `/communication/conversations/${conversationId}/messages/${messageId}/reply`,
      { content }
    );
    return response.data;
  },

  getThread: async (messageId: string): Promise<Message> => {
    const response = await apiClient.get<Message>(`/communication/messages/${messageId}/thread`);
    return response.data;
  },

  getReplyStats: async (conversationId: string): Promise<any> => {
    const response = await apiClient.get(
      `/communication/conversations/${conversationId}/reply-stats`
    );
    return response.data;
  },
};

export const chatRequestsService = {
  send: async (data: SendChatRequestDto): Promise<ChatRequest> => {
    const response = await apiClient.post<ChatRequest>('/communication/requests', data);
    return response.data;
  },

  getPending: async (): Promise<ChatRequest[]> => {
    const response = await apiClient.get<ChatRequest[]>('/communication/requests/pending');
    return response.data;
  },

  getSent: async (): Promise<ChatRequest[]> => {
    const response = await apiClient.get<ChatRequest[]>('/communication/requests/sent');
    return response.data;
  },

  respond: async (requestId: string, status: 'accepted' | 'rejected'): Promise<ChatRequest> => {
    const response = await apiClient.put<ChatRequest>(`/communication/requests/${requestId}`, {
      status,
    });
    return response.data;
  },
};

export const blockingService = {
  block: async (data: BlockUserDto): Promise<void> => {
    await apiClient.post('/communication/block', data);
  },

  unblock: async (userId: string): Promise<void> => {
    await apiClient.delete(`/communication/block/${userId}`);
  },

  getBlocked: async (): Promise<ChatRequest[]> => {
    const response = await apiClient.get<ChatRequest[]>('/communication/blocked');
    return response.data;
  },
};

export const nodesService = {
  getMyNodeUsers: async (): Promise<any[]> => {
    const response = await apiClient.get('/nodes/my-users');
    return response.data;
  },

  getNodeUsers: async (nodeId: string): Promise<any[]> => {
    const response = await apiClient.get(`/nodes/${nodeId}/users`);
    return response.data;
  },
};