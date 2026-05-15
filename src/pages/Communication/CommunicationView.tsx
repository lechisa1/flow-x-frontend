import React, { useState, useCallback } from 'react';
import { ChatSidebar } from './components/ChatSidebar/ChatSidebar';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import { ResourceSidebar } from './components/ResourceSidebar';
import { GlobalNav } from './components/GlobalNav';
import { StatsHeader } from './components/StatsHeader';
import { CreateGroupModal } from './Modals/CreateGroupModal';
import { MemberManagementModal } from './Modals/MemberManagementModal';
import { Contact, FileItem } from '../../types/chattypes'; // Removed unused Message
import { useChat } from '../../hooks/useChat';
import { INITIAL_FILES as MOCK_FILES } from './data/mockData';
import { USER_DATA } from '../Users/userData'; // Removed unused UserRecord
import { SIDEBAR_CONTACTS as INITIAL_SIDEBAR_CONTACTS } from './data/communicationData';

const CommunicationView: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_SIDEBAR_CONTACTS);
  const [sharedFiles, setSharedFiles] = useState<FileItem[]>(MOCK_FILES);

  const { 
    activeChat, 
    activeChatId, 
    messages, 
    sendMessage, 
    handleContactClick, 
    addReaction 
  } = useChat(contacts);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [editingGroup, setEditingGroup] = useState<Contact | null>(null);

  const handleCreateOrUpdateGroup = useCallback((groupData: any) => {
    setContacts(prev => {
      if (editingGroup) {
        return prev.map(c => c.id === editingGroup.id ? { ...c, ...groupData } : c);
      }
      const newGroup: Contact = {
        id: `g${Date.now()}`,
        type: 'group',
        ...groupData,
      };
      return [newGroup, ...prev];
    });
    setIsCreateModalOpen(false);
  }, [editingGroup]);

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
/>
          </aside>

          <main className="flex-1 bg-white rounded-[32px] shadow-lg border border-slate-100/50 overflow-hidden">
            <ChatWindow 
              activeChat={activeChat}
              messages={messages}
              onSend={sendMessage}
              onReaction={addReaction}
              onSelect={handleContactClick}
              // FIX: Added missing onReply prop
              onReply={(msg) => console.log(msg)}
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
        // FIX: Cast to any or ensure types match the modal's expected Interface
        initialData={editingGroup as any}
        contacts={USER_DATA as any} 
        onCreate={handleCreateOrUpdateGroup}
      />
      
      <MemberManagementModal
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        groupName={contacts.find(c => c.id === selectedGroupId)?.name || "Members"}
        isAdmin={true}
        members={contacts.find(c => c.id === selectedGroupId)?.members || []} 
        onAddMember={() => {}}
        onRemove={() => {}}
      />
    </div>
  );
};

// CRITICAL: Ensure the default export exists
export default CommunicationView;