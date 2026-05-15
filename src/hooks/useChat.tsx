import { useState, useMemo, useCallback, useEffect } from 'react';
import { Message, Contact, FileItem } from '../types/chattypes';
import { mockMessages } from '../constants/chatData'; // Assuming you still have initial data

export const useChat = (initialContacts: Contact[]) => {
  // Initialize conversations with mock data if available
  const [conversations, setConversations] = useState<Record<string, Message[]>>({
    'u1': mockMessages, // Example: loading initial messages for a user
  });
  const [activeChatId, setActiveChatId] = useState<string>(initialContacts[0]?.id || '');

  const activeChat = useMemo(() => 
    initialContacts.find(c => c.id === activeChatId), 
    [activeChatId, initialContacts]
  );

  // --- Logic: Mark as Read ---
  // We trigger this whenever the activeChatId changes or new messages arrive
  const markAsRead = useCallback((chatId: string) => {
    setConversations(prev => {
      const chatMessages = prev[chatId];
      if (!chatMessages) return prev;

      const hasUnread = chatMessages.some(m => !m.isMe && !m.isRead);
      if (!hasUnread) return prev;

      return {
        ...prev,
        [chatId]: chatMessages.map(m => 
          !m.isMe ? { ...m, isRead: true } : m
        )
      };
    });
  }, []);

  // Automatically mark as read when switching to a chat
  useEffect(() => {
    if (activeChatId) {
      markAsRead(activeChatId);
    }
  }, [activeChatId, markAsRead]);

  const sendMessage = (text?: string, file?: FileItem, replyToId?: string, voiceUrl?: string) => {
    if (!activeChatId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: text || '',
      voiceUrl,
      isMe: true,
      isRead: true, // Sender has read their own message
      timestamp: new Date().toISOString(), // Best to store as ISO string
      avatar: 'https://i.pravatar.cc/150?u=hana', 
      reactions: [], 
      file,
      replyToId
    };

    setConversations(prev => ({
      ...prev,
      [activeChatId]: [...(prev[activeChatId] || []), newMessage]
    }));
  };

  const addReaction = (messageId: string, emoji: string) => {
    const currentUserId = 'u2'; 

    setConversations(prev => {
      const chat = prev[activeChatId] || [];
      return {
        ...prev,
        [activeChatId]: chat.map(msg => {
          if (msg.id !== messageId) return msg;
          
          let reactions = [...msg.reactions];
          const existingIdx = reactions.findIndex(r => r.emoji === emoji);

          if (existingIdx > -1) {
            const reaction = reactions[existingIdx];
            const hasReacted = reaction.userIds.includes(currentUserId);

            if (hasReacted) {
              const newUserIds = reaction.userIds.filter(id => id !== currentUserId);
              if (newUserIds.length === 0) {
                reactions = reactions.filter(r => r.emoji !== emoji);
              } else {
                reactions[existingIdx] = { 
                  ...reaction, 
                  count: reaction.count - 1, 
                  userIds: newUserIds 
                };
              }
            } else {
              reactions[existingIdx] = { 
                ...reaction, 
                count: reaction.count + 1, 
                userIds: [...reaction.userIds, currentUserId] 
              };
            }
          } else {
            reactions.push({ emoji, count: 1, userIds: [currentUserId] });
          }
          return { ...msg, reactions };
        })
      };
    });
  };

  return {
    activeChat,
    activeChatId,
    messages: conversations[activeChatId] || [],
    sendMessage,
    handleContactClick: setActiveChatId,
    addReaction 
  };
};