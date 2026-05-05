import axiosInstance from './axiosInstance';

// Using types is highly recommended for production
export interface SendMessagePayload {
  text: string;
  contactId: string;
  replyToId?: string;
}

export const communicationService = {
  // Get all contacts/groups
  getContacts: async () => {
    const response = await axiosInstance.get('/contacts');
    return response.data;
  },

  // Get messages for a specific chat
  getMessages: async (contactId: string) => {
    const response = await axiosInstance.get(`/messages/${contactId}`);
    return response.data;
  },

  // Send message
  sendMessage: async (payload: SendMessagePayload) => {
    const response = await axiosInstance.post('/messages', payload);
    return response.data;
  },

  // Upload file
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  }
};