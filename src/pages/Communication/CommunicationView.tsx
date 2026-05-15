import React, { useState, useCallback, useMemo } from 'react';

// Components
import { ChatSidebar } from './components/ChatSidebar/ChatSidebar';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import { ResourceSidebar } from './components/ResourceSidebar';
import { GlobalNav } from './components/GlobalNav';
import { StatsHeader } from './components/StatsHeader';

// Modals
import { CreateGroupModal } from './Modals/CreateGroupModal';
import { MemberManagementModal } from './Modals/MemberManagementModal';

// Types, Hooks & Data
import { Message, Contact, FileItem } from '../../types/chattypes';
import { useChat } from '../../hooks/useChat';
import { INITIAL_FILES as MOCK_FILES } from './data/mockData';
import { USER_DATA, UserRecord } from '../Users/userData'; 
import { SIDEBAR_CONTACTS as INITIAL_SIDEBAR_CONTACTS } from './data/communicationData';

const CommunicationView: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_SIDEBAR_CONTACTS);
  
  // Manage files in state so we can add new uploads dynamically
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
  const [editingGroup, setEditingGroup] = useState<any>(null);

  // --- File Upload Logic ---
  const handleOnSend = useCallback((text?: string, file?: FileItem, replyToId?: string, voiceUrl?: string) => {
    // If a file is part of the message, add it to the ResourceSidebar list
    if (file) {
      setSharedFiles(prev => [file, ...prev]);
    }
    // Pass the data to the useChat hook to update the message thread
    sendMessage(text, file, replyToId, voiceUrl);
  }, [sendMessage]);

  // --- Group Management Logic ---
  const currentGroupMembers = useMemo(() => {
    const group = contacts.find(c => c.id === selectedGroupId);
    return group?.members || [];
  }, [selectedGroupId, contacts]);

  const handleOpenCreate = () => {
    setEditingGroup(null);
    setSelectedGroupId(null);
    setIsCreateModalOpen(true);
  };

  const handleOpenEdit = useCallback((group: Contact) => {
    setEditingGroup({
      name: group.name,
      description: (group as any).description || "",
      members: group.members || []
    });
    setSelectedGroupId(group.id);
    setIsCreateModalOpen(true);
  }, []);

  const handleManageMembers = useCallback((group: Contact) => {
    setSelectedGroupId(group.id);
    setIsMemberModalOpen(true);
  }, []);

  const handleSaveGroup = (groupData: { name: string; description: string; members: Contact[] }) => {
    if (selectedGroupId) {
      setContacts(prev => prev.map(c => 
        c.id === selectedGroupId 
          ? { ...c, ...groupData, memberCount: groupData.members.length } 
          : c
      ));
    } else {
      const newGroup: Contact = {
        id: `group-${Date.now()}`,
        type: 'group',
        name: groupData.name,
        role: 'Project Group',
        avatar: '/icons/flowx_logo.svg', 
        status: 'Active', 
        members: groupData.members,
        memberCount: groupData.members.length,
        department: groupData.members[0]?.department || 'General',
        ...({ description: groupData.description } as any)
      };
      setContacts(prev => [newGroup, ...prev]);
      handleContactClick(newGroup.id);
    }
    setIsCreateModalOpen(false);
  };

  const handleAddMember = (newUser: UserRecord) => {
    setContacts(prev => prev.map(contact => {
      if (contact.id === selectedGroupId) {
        if (contact.members?.some(m => m.id === newUser.id)) return contact;
        const updatedMembers = [...(contact.members || []), { ...newUser, type: 'individual' as const }];
        return { ...contact, members: updatedMembers, memberCount: updatedMembers.length };
      }
      return contact;
    }));
  };

  const handleRemoveMember = (memberId: string) => {
    setContacts(prev => prev.map(contact => {
      if (contact.id === selectedGroupId) {
        const updatedMembers = (contact.members || []).filter(m => m.id !== memberId);
        return { ...contact, members: updatedMembers, memberCount: updatedMembers.length };
      }
      return contact;
    }));
  };

  return (
    <div className="h-screen w-full bg-[#F8F9FB] flex font-jost overflow-hidden">
      <div className="flex-1 flex flex-col p-6 lg:p-2 overflow-hidden">
        <GlobalNav />
        <StatsHeader /> 

        <div className="flex-1 flex gap-1 overflow-hidden mt-1">
          <aside className="w-[320px] flex flex-col overflow-hidden">
            <div className="flex-1 bg-white rounded-[32px] shadow-sm border border-slate-100/50 overflow-hidden">
              <ChatSidebar 
                contacts={contacts} 
                activeId={activeChatId}
                onSelect={handleContactClick}
                onAddGroup={handleOpenCreate}
                onEditGroup={handleOpenEdit} 
              />
            </div>
          </aside>

          <main className="flex-1 flex flex-col overflow-hidden">
            <section className="flex-1 bg-white rounded-[32px] shadow-lg border border-slate-100/50 flex flex-col overflow-hidden">
              <ChatWindow 
                activeChat={activeChat}
                messages={messages}
                onSend={handleOnSend} // Use the local handler to intercept file uploads
                onReaction={addReaction}
                onReply={(msg: Message) => console.log("Reply to:", msg.id)} 
                onSelect={handleContactClick}
                onOpenMembers={() => activeChat && handleManageMembers(activeChat)}
              />
            </section>
          </main>
        </div>
      </div>

      <aside className="w-[380px] bg-white p-2 lg:p-10 flex flex-col overflow-hidden border-l border-slate-100">
        {/* Sidebar now uses stateful files instead of static INITIAL_FILES */}
        <ResourceSidebar files={sharedFiles} />
      </aside>

      {/* Modals remain the same */}
      <CreateGroupModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        initialData={editingGroup}
        contacts={USER_DATA as unknown as Contact[]} 
        onCreate={handleSaveGroup}
      />

      <MemberManagementModal
        isOpen={isMemberModalOpen}
        onClose={() => {
          setIsMemberModalOpen(false);
          setSelectedGroupId(null);
        }}
        groupName={contacts.find(c => c.id === selectedGroupId)?.name || "Group Members"}
        isAdmin={true}
        members={currentGroupMembers} 
        onAddMember={handleAddMember}
        onRemove={handleRemoveMember}
      />
    </div>
  );
};

export default CommunicationView;