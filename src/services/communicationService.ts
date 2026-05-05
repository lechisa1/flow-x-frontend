import axiosInstance from '../api/axiosInstance';

export const communicationService = {
  // Fetch all messages for a specific contact or group
  getMessages: async (contactId: string) => {
    const response = await axiosInstance.get(`/messages/${contactId}`);
    return response.data;
  },

  // Send a new message
  sendMessage: async (payload: { text: string; contactId: string; replyToId?: string }) => {
    const response = await axiosInstance.post('/messages', payload);
    return response.data;
  },

  // Handle file uploads (multipart/form-data)
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};