import React, { useState, useCallback, useEffect } from 'react';
import { ChatSidebar } from './components/ChatSidebar/ChatSidebar';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import { ResourceSidebar } from './components/ResourceSidebar';
import { GlobalNav } from './components/GlobalNav';
import { StatsHeader } from './components/StatsHeader';
import { CreateGroupModal } from './Modals/CreateGroupModal';
import { MemberManagementModal } from './Modals/MemberManagementModal';
import { Contact, FileItem } from '../../types/chattypes';
import { useChat } from '../../hooks/useChat';
import { INITIAL_FILES as MOCK_FILES } from './data/mockData';
import { USER_DATA } from '../Users/userData';
import { usersService } from '../../api/services/auth.service';

const CommunicationView: React.FC = () => {
  const [sharedFiles] = useState<FileItem[]>(MOCK_FILES);

  const {
    activeChat,
    activeChatId,
    messages,
    sendMessage,
    handleContactClick,
    addReaction,
    loadConversations,
    contacts,
    startConversation,
    chatWithUser,
    existingDirectMessageUserIds,
  } = useChat([]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [editingGroup, setEditingGroup] = useState<Contact | null>(null);
  const [availableUsers, setAvailableUsers] = useState<any[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const users = await usersService.getAll();
        setAvailableUsers(users);
      } catch (error) {
        console.error('Failed to load users:', error);
      }
    };
    loadUsers();
  }, []);

  const handleCreateGroup = useCallback(async (groupData: any) => {
    const participantIds = groupData.members.map((m: any) => m.id);
    await startConversation(participantIds, groupData.name);
    setIsCreateModalOpen(false);
  }, [startConversation]);

  const handleUpdateGroup = useCallback((groupData: any) => {
    loadConversations();
    setIsCreateModalOpen(false);
  }, [loadConversations]);

  const handleCreateOrUpdateGroup = editingGroup ? handleUpdateGroup : handleCreateGroup;

  return (
    <div className="h-screen w-full bg-[#F8F9FB] flex font-jost overflow-hidden">
      <div className="flex-1 flex flex-col p-2 overflow-hidden">
        <GlobalNav />
        <StatsHeader />

        <div className="flex-1 flex gap-2 overflow-hidden mt-1">
          <aside className="w-80 shrink-0 flex flex-col overflow-hidden">
<ChatSidebar
               contacts={contacts}
               activeId={activeChatId}
               onSelect={handleContactClick}
               onAddGroup={() => {
                 setEditingGroup(null);
                 setIsCreateModalOpen(true);
               }}
               onEditGroup={(group) => {
                 setEditingGroup(group);
                 setIsCreateModalOpen(true);
               }}
               onManageMembers={(group) => {
                 setSelectedGroupId(group.id);
                 setIsMemberModalOpen(true);
               }}
               onChatWithUser={chatWithUser}
               availableUsers={availableUsers}
               existingDirectMessageUserIds={existingDirectMessageUserIds}
             />
          </aside>

          <main className="flex-1 bg-white rounded-[32px] shadow-lg border border-slate-100/50 overflow-hidden">
            <ChatWindow
              activeChat={activeChat}
              messages={messages}
              onSend={sendMessage}
              onReaction={addReaction}
              onSelect={handleContactClick}
              onReply={(msg) => console.log('Reply to:', msg)}
              onOpenMembers={() => {
                if (activeChat?.type === 'group') {
                  setSelectedGroupId(activeChat.id);
                  setIsMemberModalOpen(true);
                }
              }}
            />
          </main>
        </div>
      </div>

      <aside className="w-[360px] bg-white p-4 flex flex-col overflow-hidden border-l border-slate-100 shrink-0">
        <ResourceSidebar files={sharedFiles} />
      </aside>

      <CreateGroupModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        initialData={editingGroup as any}
        contacts={availableUsers.map(u => ({
          id: u.user_id,
          name: u.full_name,
          type: 'individual',
          avatar: u.profile_pic_url,
          phone: u.phone,
          department: u.org_node?.node_name,
        })) as any}
        onCreate={handleCreateOrUpdateGroup}
      />

      <MemberManagementModal
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        groupName={contacts.find((c: Contact) => c.id === selectedGroupId)?.name || "Members"}
        isAdmin={true}
        members={contacts.find((c: Contact) => c.id === selectedGroupId)?.members || []}
        onAddMember={() => {}}
        onRemove={() => {}}
      />
    </div>
  );
};

export default CommunicationView;