import {
  conversationsService,
  messagesService,
  chatRequestsService,
  blockingService,
  PaginatedResponse,
} from '../api/services/communication.service';
import {
  Conversation,
  Message,
  ChatRequest,
  CreateConversationDto,
  SendMessageDto,
  SendChatRequestDto,
} from '../api/types/communication.types';

export type {
  Conversation,
  Message,
  ChatRequest,
  CreateConversationDto,
  SendMessageDto,
  SendChatRequestDto,
};

export const communicationService = {
  getMessages: async (contactId: string) => {
    const response: PaginatedResponse<Message> = await conversationsService.getMessages(contactId);
    return response.data;
  },

  sendMessage: async (payload: { text: string; contactId: string; replyToId?: string }) => {
    const message = await conversationsService.sendMessage(payload.contactId, {
      content: payload.text,
      parent_message_id: payload.replyToId,
    });
    return message;
  },

  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(
      process.env.REACT_APP_API_URL || 'http://localhost:5000/api/files/upload',
      {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    return response.json();
  },
};