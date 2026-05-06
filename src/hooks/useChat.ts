import { useState, useEffect } from 'react';
import { communicationService } from '../services/communicationService';

export const useChat = (activeContactId: string) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await communicationService.getMessages(activeContactId);
      setMessages(data);
    } catch (error) {
      console.error("Failed to fetch messages", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [activeContactId]);

  return { messages, loading, refresh: fetchMessages };
};