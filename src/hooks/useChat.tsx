import { useState, useMemo, useCallback, useEffect } from 'react';
import { Message, Contact, FileItem } from '../types/chattypes';
import { conversationsService, PaginatedResponse } from '../api/services/communication.service';
import { Conversation, Message as BackendMessage } from '../api/types/communication.types';

export interface User {
  user_id: string;
  full_name: string;
  email: string;
  profile_pic_url?: string;
}

function transformBackendMessage(backendMsg: BackendMessage, currentUserId?: string): Message {
  return {
    id: backendMsg.message_id,
    text: backendMsg.content_text,
    isMe: backendMsg.sender_user_id === currentUserId,
    timestamp: backendMsg.created_at,
    avatar: backendMsg.sender_profile_pic || '',
    reactions: (backendMsg.reactions || []).map(r => ({
      emoji: r.reaction_type,
      count: 1,
      userIds: [r.user_id],
    })),
    isRead: backendMsg.is_read ?? true,
    replyToId: backendMsg.parent_message_id,
    file: backendMsg.attachments?.[0] ? {
      id: backendMsg.attachments[0].file_id,
      name: backendMsg.attachments[0].file_name,
      type: '',
      size: '',
      url: backendMsg.attachments[0].file_url,
    } : undefined,
  };
}

function transformConversationToContact(conversation: Conversation, currentUserId?: string): Contact {
  const otherParticipant = conversation.participants?.find(p => p.user_id !== currentUserId);
  return {
    id: conversation.conversation_id,
    name: conversation.conversation_type === 'direct' 
      ? otherParticipant?.full_name || conversation.title 
      : conversation.title,
    type: conversation.conversation_type === 'direct' ? 'individual' : 'group',
    avatar: otherParticipant?.profile_pic_url || conversation.participants?.[0]?.profile_pic_url || '',
    email: otherParticipant?.email,
    phone: otherParticipant?.phone,
    unreadCount: conversation.unread_count,
    memberCount: conversation.participant_count,
    members: conversation.participants?.map(p => ({
      id: p.user_id,
      name: p.full_name,
      type: 'individual',
      avatar: p.profile_pic_url,
      role: p.is_admin ? 'admin' : 'member',
      status: 'Active',
    })),
  };
}

export const useChat = (initialContacts: Contact[] = []) => {
  const [conversations, setConversations] = useState<Record<string, Message[]>>({});
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activeChatId, setActiveChatId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>('');

  const activeChat = useMemo(() =>
    contacts.find(c => c.id === activeChatId),
    [contacts, activeChatId]
  );

  useEffect(() => {
    const storedUserId = localStorage.getItem('user_id');
    if (storedUserId) {
      setCurrentUserId(storedUserId);
    }
  }, []);

  const loadConversations = useCallback(async () => {
    setLoading(true);
    try {
      const response = await conversationsService.getAll();
      const mappedContacts = response.map(c => transformConversationToContact(c, currentUserId));
      setContacts(mappedContacts);
      if (mappedContacts.length > 0 && !activeChatId) {
        setActiveChatId(mappedContacts[0].id);
      }
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setLoading(false);
    }
  }, [activeChatId, currentUserId]);

  const loadMessages = useCallback(async (conversationId: string, page = 1) => {
    setIsLoadingMessages(true);
    try {
      const response: PaginatedResponse<BackendMessage> = await conversationsService.getMessages(conversationId, { page, limit: 50 });
      const backendMessages = response.data;
      const transformedMessages = backendMessages.map(msg => transformBackendMessage(msg, currentUserId));

      setConversations(prev => ({
        ...prev,
        [conversationId]: page === 1
          ? transformedMessages
          : [...(prev[conversationId] || []), ...transformedMessages],
      }));
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      setIsLoadingMessages(false);
    }
  }, [currentUserId]);

  useEffect(() => {
    if (currentUserId) {
      loadConversations();
    }
  }, [currentUserId, loadConversations]);

  useEffect(() => {
    if (activeChatId && currentUserId) {
      const convMessages = conversations[activeChatId];
      if (!convMessages || convMessages.length === 0) {
        loadMessages(activeChatId, 1);
      }
    }
  }, [activeChatId, conversations, currentUserId, loadMessages]);

  const sendMessage = useCallback(async (text?: string, file?: FileItem, replyToId?: string, voiceUrl?: string) => {
    if (!activeChatId || !text?.trim()) return;

    try {
      const message = await conversationsService.sendMessage(activeChatId, {
        content: text.trim(),
        parent_message_id: replyToId,
      });

      const newMessage: Message = {
        id: message.message_id || Date.now().toString(),
        text: text.trim(),
        isMe: true,
        isRead: true,
        timestamp: new Date().toISOString(),
        avatar: '',
        reactions: [],
      };

      setConversations(prev => ({
        ...prev,
        [activeChatId]: [...(prev[activeChatId] || []), newMessage],
      }));
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  }, [activeChatId]);

  const sendReply = useCallback(async (text: string, replyToMessageId: string) => {
    if (!activeChatId || !text?.trim()) return;

    try {
      const message = await conversationsService.reply(activeChatId, replyToMessageId, text.trim());

      const newMessage: Message = {
        id: message.message_id || Date.now().toString(),
        text: text.trim(),
        isMe: true,
        isRead: true,
        timestamp: new Date().toISOString(),
        avatar: '',
        reactions: [],
        replyToId: replyToMessageId,
      };

      setConversations(prev => ({
        ...prev,
        [activeChatId]: [...(prev[activeChatId] || []), newMessage],
      }));
    } catch (error) {
      console.error('Failed to send reply:', error);
    }
  }, [activeChatId]);

  const addReaction = useCallback(async (messageId: string, emoji: string) => {
    if (!activeChatId) return;

    setConversations(prev => {
      const chat = prev[activeChatId] || [];
      return {
        ...prev,
        [activeChatId]: chat.map(msg => {
          if (msg.id !== messageId) return msg;

          let reactions = [...(msg.reactions || [])];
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
                  userIds: newUserIds,
                };
              }
            } else {
              reactions[existingIdx] = {
                ...reaction,
                count: reaction.count + 1,
                userIds: [...reaction.userIds, currentUserId],
              };
            }
          } else {
            reactions.push({ emoji, count: 1, userIds: [currentUserId] });
          }
          return { ...msg, reactions };
        }),
      };
    });
  }, [activeChatId, currentUserId]);

  const startConversation = useCallback(async (participantIds: string[], title?: string) => {
    try {
      const conversation = await conversationsService.create({
        title: title || `Chat`,
        conversation_type: participantIds.length > 1 ? 'group' : 'direct',
        participant_ids: participantIds,
      });

      await loadConversations();
      setActiveChatId(conversation.conversation_id);

      return conversation;
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  }, [loadConversations]);

  const chatWithUser = useCallback(async (userId: string) => {
    const existingContact = contacts.find(c => 
      c.type === 'individual' && 
      c.members?.length === 2 &&
      c.members.some(m => m.id === userId) &&
      c.members.some(m => m.id === currentUserId)
    );
    if (existingContact) {
      setActiveChatId(existingContact.id);
      return;
    }
    return startConversation([userId]);
  }, [contacts, startConversation, currentUserId]);

  const existingDirectMessageUserIds = useMemo(() => 
    contacts.filter(c => c.type === 'individual').flatMap(c => c.members?.map(m => m.id) || []).filter(id => id !== currentUserId),
    [contacts, currentUserId]
  );

  return {
    activeChat,
    activeChatId,
    messages: conversations[activeChatId] || [],
    sendMessage,
    sendReply,
    handleContactClick: setActiveChatId,
    addReaction,
    loading,
    isLoadingMessages,
    loadConversations,
    loadMessages,
    contacts,
    startConversation,
    chatWithUser,
    existingDirectMessageUserIds,
  };
};