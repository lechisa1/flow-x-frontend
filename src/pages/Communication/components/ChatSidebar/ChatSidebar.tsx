import React, { useState, useMemo } from "react";
import { Contact } from "../../../../types/chattypes";
import { GroupActionMenu } from "../GroupActionMenu";
import { Plus, Search, X, MessageCircle, CheckCircle } from "lucide-react";

interface User {
  user_id: string;
  full_name: string;
  email: string;
  profile_pic_url?: string;
}

interface ChatSidebarProps {
  contacts: Contact[];
  activeId: string;
  onSelect: (id: string) => void;
  onAddGroup: () => void;
  onEditGroup: (group: Contact) => void;
  onManageMembers: (group: Contact) => void;
  onChatWithUser?: (userId: string) => void;
  availableUsers?: User[];
  existingDirectMessageUserIds?: string[];
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  contacts,
  activeId,
  onSelect,
  onAddGroup,
  onEditGroup,
  onManageMembers,
  onChatWithUser,
  availableUsers,
  existingDirectMessageUserIds,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return contacts;

    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.role?.toLowerCase().includes(query),
    );
  }, [contacts, searchQuery]);

  // Show ALL available users by default (not just search results)
  const filteredUsers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return availableUsers || []; // ✅ Show all users when no search

    return (availableUsers || []).filter(
      (u: any) =>
        (u.full_name || u.username || "").toLowerCase().includes(query) ||
        (u.email || "").toLowerCase().includes(query),
    );
  }, [availableUsers, searchQuery]);

  const groups = useMemo(
    () => filteredContacts.filter((c) => c.type === "group"),
    [filteredContacts],
  );

  const directMessages = useMemo(
    () => filteredContacts.filter((c) => c.type !== "group"),
    [filteredContacts],
  );

  // Helper to check if user already has a conversation
  const hasExistingConversation = (userId: string) => {
    return existingDirectMessageUserIds?.includes(userId) || false;
  };

  return (
    <div className="w-full h-full flex flex-col font-jost bg-white border-r border-slate-100 overflow-hidden rounded-[10px] shadow-sm">
      <div className="p-5 pb-2">
        <div className="relative group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#143481]"
            size={18}
          />
          <input
            type="text"
            placeholder="Search chats or users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F8F9FB] border border-slate-100 rounded-[12px] py-2.5 pl-10 pr-10 text-[14px] outline-none focus:border-[#143481]/30"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-8 custom-scrollbar">
        <section>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-[18px] font-bold text-[#CBD5E1] capitalize">
              Groups
            </h3>
            <button
              onClick={onAddGroup}
              className="bg-[#143481] text-white p-1.5 rounded-[8px] hover:bg-[#0d2766] transition-colors"
            >
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>

          <div className="space-y-2">
            {groups.length > 0 ? (
              groups.map((group: Contact) => (
                <div
                  key={group.id}
                  onClick={() => onSelect(group.id)}
                  className={`flex items-center gap-1 p-1 rounded-[12px] cursor-pointer border transition-all ${
                    activeId === group.id
                      ? "bg-[#E7EBF4] border-[#143481]/20"
                      : "bg-transparent border-transparent hover:bg-slate-50"
                  }`}
                >
                  <div className="w-11 h-11 shadow-sm rounded-[10px] bg-slate-100 flex items-center justify-center overflow-hidden shrink-0">
                    {group.avatar ? (
                      <img
                        src={group.avatar}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                    ) : (
                      <div className="bg-gradient-to-br from-[#143481] to-[#1B388A] text-white w-full h-full flex items-center justify-center font-bold text-lg">
                        {group.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1 px-2">
                    <p
                      className={`text-[14px] font-bold truncate ${
                        activeId === group.id
                          ? "text-[#143481]"
                          : "text-slate-700"
                      }`}
                    >
                      {group.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {group.memberCount || group.members?.length || 0} Members
                    </p>
                  </div>
                  <div
                    className={`shrink-0 ${
                      activeId === group.id
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GroupActionMenu
                      group={group}
                      onEdit={() => onEditGroup(group)}
                      onManageMembers={() => onManageMembers(group)}
                    />
                  </div>
                </div>
              ))
            ) : !searchQuery ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                <MessageCircle size={32} className="mx-auto mb-2 opacity-50" />
                No groups yet
              </div>
            ) : null}
          </div>
        </section>

        <section>
          <h3 className="text-[18px] font-bold text-[#CBD5E1] mb-4 px-1 capitalize">
            Direct Messages
          </h3>
          <div className="space-y-1">
            {directMessages && directMessages.length > 0 ? (
              directMessages.map((dm: Contact) => {
                const statusBadge =
                  dm.status === "Active" ? (
                    <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  ) : null;
                return (
                  <div
                    key={dm.id}
                    onClick={() => onSelect(dm.id)}
                    className={`flex items-center gap-1 p-1 rounded-[12px] border transition-all ${
                      activeId === dm.id
                        ? "bg-[#E7EBF4] border-[#143481]/20"
                        : "bg-transparent border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div className="relative w-11 h-11 rounded-[10px] overflow-hidden shrink-0">
                      <img
                        src={dm.avatar || "/icons/profile_icon.svg"}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                      {statusBadge}
                    </div>
                    <div className="min-w-0 flex-1 px-2">
                      <p
                        className={`text-[14px] font-bold truncate ${
                          activeId === dm.id
                            ? "text-[#143481]"
                            : "text-slate-700"
                        }`}
                      >
                        {dm.name}
                      </p>
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 capitalize">
                        {dm.phone || dm.role || "Member"}
                      </span>
                    </div>
                    {dm.unreadCount && dm.unreadCount > 0 && (
                      <div className="shrink-0 mr-2">
                        <span className="bg-[#143481] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                          {dm.unreadCount > 99 ? "99+" : dm.unreadCount}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            ) : !searchQuery ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                <MessageCircle size={32} className="mx-auto mb-2 opacity-50" />
                No direct messages yet
              </div>
            ) : null}
          </div>
        </section>

        {/* ALL USERS SECTION - Shows all available users by default */}
        {filteredUsers.length > 0 && (
          <section>
            <h3 className="text-[13px] font-bold text-[#1B388A] mb-3 px-1 uppercase text-xs tracking-wider">
              All Users ({filteredUsers.length})
            </h3>
            <div className="space-y-1">
              {filteredUsers.map((user: any) => {
                const hasConversation = hasExistingConversation(user.user_id);

                return (
                  <div
                    key={user.user_id}
                    onClick={() => {
                      if (!hasConversation) {
                        onChatWithUser?.(user.user_id);
                      } else {
                        const existingContact = contacts.find((c) =>
                          c.members?.some((m) => m.id === user.user_id),
                        );
                        if (existingContact) {
                          onSelect(existingContact.id);
                        }
                      }
                    }}
                    className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all ${
                      hasConversation
                        ? "hover:bg-blue-50/50 border border-transparent hover:border-[#143481]/10"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <img
                      src={
                        user.profile_pic_url ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.full_name || user.username,
                        )}&background=143481&color=fff`
                      }
                      className="w-10 h-10 rounded-full object-cover"
                      alt=""
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-[14px] font-medium text-slate-700 truncate">
                          {user.full_name || user.username}
                        </p>
                        {hasConversation && (
                          <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full flex items-center gap-1 whitespace-nowrap">
                            <CheckCircle size={10} />
                            Chat exists
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>
                    {!hasConversation ? (
                      <button className="bg-[#143481] text-white p-1.5 rounded-full hover:bg-[#0d2766] transition-colors">
                        <MessageCircle size={14} />
                      </button>
                    ) : (
                      <button className="text-[#143481] text-xs font-medium px-2 py-1 rounded-full hover:bg-blue-100 transition-colors">
                        Open chat
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* No users available */}
        {filteredUsers.length === 0 &&
          availableUsers?.length === 0 &&
          !searchQuery && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageCircle size={24} className="text-slate-400" />
              </div>
              <p className="text-slate-500 text-sm">No users available</p>
            </div>
          )}
      </div>
    </div>
  );
};
