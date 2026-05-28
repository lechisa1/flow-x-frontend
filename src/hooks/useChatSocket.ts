import { useEffect, useRef, useCallback } from 'react';
// Note: socket.io-client needs to be installed for real-time features
// npm install socket.io-client
// For now, this is a stub that can be enabled later

interface UseChatSocketOptions {
  userId?: string;
  onMessage?: (message: any) => void;
  onTyping?: (data: any) => void;
  onReaction?: (data: any) => void;
  onRead?: (data: any) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const useChatSocket = ({
  userId,
  onMessage,
  onTyping,
  onReaction,
  onRead,
}: UseChatSocketOptions) => {
  const socketRef = useRef<any>(null);

  const connect = useCallback(() => {
    const token = localStorage.getItem('token');
    if (!token) return null;

    // Socket connection would be established here when socket.io-client is installed
    // const socket = io((process.env.REACT_APP_API_URL || 'http://localhost:5000/api').replace('/api', ''), {
    //   auth: { token },
    //   transports: ['websocket'],
    // });
    // socketRef.current = socket;
    return null;
  }, [onMessage, onTyping, onReaction, onRead]);

  useEffect(() => {
    connect();
    return () => {
      socketRef.current?.disconnect?.();
    };
  }, [connect]);

  const joinConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit('join_conversation', { conversation_id: conversationId });
  }, []);

  const sendTyping = useCallback((conversationId: string, isTyping: boolean) => {
    socketRef.current?.emit('typing', { conversation_id: conversationId, is_typing: isTyping });
  }, []);

  const markRead = useCallback((conversationId: string, messageId: string) => {
    socketRef.current?.emit('mark_read', { conversation_id: conversationId, message_id: messageId });
  }, []);

  return {
    socket: socketRef.current,
    joinConversation,
    sendTyping,
    markRead,
    isConnected: socketRef.current?.connected ?? false,
  };
};