import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, X, LogOut, User, Settings, FileText, Users, ClipboardList, MessageCircle, Shield, Database, MessageSquare, LayoutDashboard } from 'lucide-react';
import GlobalSearchModal from './GlobalSearchModal';
import { RESOURCE_MOCK } from '../../pages/Resources/_data/resourceMock';
import { USER_DATA } from '../../pages/Users/userData';
import { MOCK_POSTS } from '../../pages/Forum/_components/forumData';
import { activeAnnouncements, myNotices, managerNotices } from '../../pages/Notices/_data/notices';
import { mockRoles } from '../../pages/Roles/roleData';
import { BASE_DATA_MOCK } from '../../pages/Data/baseDataMock';
import { INITIAL_CONTACTS, INITIAL_FILES } from '../../pages/Communication/data/mockData';
import type { Contact, FileItem } from '../../types/chattypes';
import type { GlobalSearchResultGroup } from './GlobalSearchModal';

interface HeaderProps {
  toggleSidebar: () => void;
}

interface Notification {
  id: number;
  title: string;
  message: string;
  page: string;
  time: string;
  icon: string;
}

interface SearchTaskItem {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
}

interface SearchForumPostItem {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  status: string;
}

const TASK_MOCK: SearchTaskItem[] = [
  {
    id: '1',
    title: 'EIC Project phase II',
    description: 'Build secure login, registration, and role-based access control for users.',
    priority: 'High',
    status: 'Todo',
  },
  {
    id: '2',
    title: 'Database Design',
    description: 'Create optimized database structure for users, tasks, and system data.',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: '3',
    title: 'Predictive Model Development',
    description: 'Build models to predict outcomes using historical data.',
    priority: 'Low',
    status: 'Todo',
  },
  {
    id: '4',
    title: 'NLP Processing Pipeline',
    description: 'Develop text analysis system for classification and sentiment analysis.',
    priority: 'Low',
    status: 'Completed',
  },
  {
    id: '5',
    title: 'UI/UX Design Review',
    description: 'Review and improve user interface design for better user experience.',
    priority: 'Medium',
    status: 'Todo',
  },
  {
    id: '6',
    title: 'API Documentation',
    description: 'Create comprehensive API documentation for all endpoints.',
    priority: 'High',
    status: 'In Progress',
  },
  {
    id: '7',
    title: 'Testing Suite Setup',
    description: 'Set up automated testing suite with unit and integration tests.',
    priority: 'Medium',
    status: 'Todo',
  },
  {
    id: '8',
    title: 'Performance Optimization',
    description: 'Optimize application performance and reduce load times.',
    priority: 'Low',
    status: 'Completed',
  },
];

const FORUM_POSTS: SearchForumPostItem[] = MOCK_POSTS.map((post) => ({
  id: post.id,
  title: post.title,
  description: post.excerpt || post.content,
  author: post.author,
  category: post.category,
  status: 'Published',
}));

export default function Header({ toggleSidebar }: HeaderProps) {
  const userName = localStorage.getItem('userName') || "";
  const userEmail = localStorage.getItem('userEmail') || "";
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const routeMap: Record<string, string> = {
    Dashboard: '/dashboard',
    Communication: '/communication',
    Tasks: '/tasks',
    Notices: '/notices',
    Forum: '/forum',
    Resources: '/resources',
    Users: '/users',
    Roles: '/roles',
    Data: '/data',
    Settings: '/settings',
    'Account Information': '/settings?view=account',
  };

  const handleNavigate = (page: string) => {
    const path = routeMap[page] || '/dashboard';
    navigate(path);
    setShowNotifications(false);
    setShowProfileMenu(false);
  };

  const notifications: Notification[] = [
    {
      id: 1,
      title: "New Task Assigned",
      message: "You have been assigned a new task: Complete project report",
      page: "Tasks",
      time: "5 min ago",
      icon: "📋"
    },
    {
      id: 2,
      title: "New Message",
      message: "Sarah sent you a message in the Communication channel",
      page: "Communication",
      time: "15 min ago",
      icon: "💬"
    },
    {
      id: 3,
      title: "Dashboard Update",
      message: "Your monthly statistics are now available",
      page: "Dashboard",
      time: "1 hour ago",
      icon: "📊"
    },
    {
      id: 4,
      title: "New Resource Available",
      message: "A new training document has been uploaded",
      page: "Resources",
      time: "2 hours ago",
      icon: "📄"
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSearchModal(false);
      }
    };

    if (showSearchModal) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => document.removeEventListener('keydown', handleEscape);
  }, [showSearchModal]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesQuery = (value: string) => value.toLowerCase().includes(normalizedQuery);
  const isContact = (item: Contact | FileItem): item is Contact =>
    item.type === 'individual' || item.type === 'group';

  const searchGroups = useMemo<GlobalSearchResultGroup[]>(() => {
    if (!normalizedQuery) {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, items: [] },
        { id: 'resources', label: 'Resources', icon: FileText, items: [] },
        { id: 'users', label: 'Users', icon: Users, items: [] },
        { id: 'tasks', label: 'Tasks', icon: ClipboardList, items: [] },
        { id: 'forum', label: 'Forum', icon: MessageCircle, items: [] },
        { id: 'notices', label: 'Notices', icon: Bell, items: [] },
        { id: 'roles', label: 'Roles', icon: Shield, items: [] },
        { id: 'data', label: 'Data', icon: Database, items: [] },
        { id: 'communication', label: 'Communication', icon: MessageSquare, items: [] },
        { id: 'settings', label: 'Settings', icon: Settings, items: [] },
      ];
    }

    const resourceItems = RESOURCE_MOCK.filter((resource) =>
      [resource.title, resource.summary, resource.tags]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    )
      .slice(0, 6)
      .map((resource) => ({
        id: resource.id,
        title: resource.title,
        subtitle: resource.summary,
        route: '/resources',
      }));

    const userItems = USER_DATA.filter((user) =>
      [user.name, user.email, user.department, user.role]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    )
      .slice(0, 6)
      .map((user) => ({
        id: user.id,
        title: user.name,
        subtitle: [user.email, user.department].filter(Boolean).join(' • '),
        route: '/users',
      }));

    const taskItems = TASK_MOCK.filter((task) =>
      [task.title, task.description, task.status, task.priority]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    )
      .slice(0, 6)
      .map((task) => ({
        id: task.id,
        title: task.title,
        subtitle: `${task.priority} • ${task.status}`,
        route: '/tasks',
      }));

    const forumItems = FORUM_POSTS.filter((post) =>
      [post.title, post.description, post.author, post.category, post.status]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    )
      .slice(0, 6)
      .map((post) => ({
        id: post.id,
        title: post.title,
        subtitle: `${post.category} • ${post.author}`,
        route: '/forum',
      }));

    const noticeItems = ([...myNotices, ...activeAnnouncements, ...managerNotices] as Array<{
      id: string;
      title: string;
      description?: string;
      category?: string;
      author?: string;
    }>)
      .filter((notice) =>
        [notice.title, notice.description, notice.category, notice.author]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      )
      .slice(0, 6)
      .map((notice) => ({
        id: notice.id,
        title: notice.title,
        subtitle: notice.category || notice.author || 'Notice',
        route: '/notices',
      }));

    const roleItems = mockRoles
      .filter((role) => [role.name, role.description].join(' ').toLowerCase().includes(normalizedQuery))
      .slice(0, 6)
      .map((role) => ({
        id: role.id,
        title: role.name,
        subtitle: role.description,
        route: '/roles',
      }));

    const baseDataItems = Object.entries(BASE_DATA_MOCK)
      .flatMap(([groupKey, records]) =>
        records.map((record) => ({
          id: `${groupKey}-${record.id}`,
          title: record.title,
          subtitle: record.description,
          route: '/data',
        }))
      )
      .filter((item) => matchesQuery(`${item.title} ${item.subtitle ?? ''}`))
      .slice(0, 6);

    const communicationRecords = [...INITIAL_CONTACTS, ...INITIAL_FILES] as Array<Contact | FileItem>;
    const communicationItems = communicationRecords
      .filter((item) => matchesQuery(item.name))
      .slice(0, 6)
      .map((item) => ({
        id: item.id,
        title: item.name,
        subtitle: isContact(item)
          ? item.memberCount
            ? `${item.memberCount} members`
            : item.role || 'Contact'
          : item.type,
        route: '/communication',
      }));

    const settingsItems = [
      { id: 'profile', title: 'Profile', subtitle: 'Account profile and identity', route: '/settings?view=account' },
      { id: 'personal', title: 'Personal Information', subtitle: 'Contact details and bio', route: '/settings' },
      { id: 'permissions', title: 'Role & Permissions', subtitle: 'Access rights and role settings', route: '/settings' },
      { id: 'notifications', title: 'Notification Preferences', subtitle: 'Channels and alerts', route: '/settings' },
      { id: 'security', title: 'Security Settings', subtitle: 'Password and login security', route: '/settings' },
    ].filter((item) => matchesQuery(`${item.title} ${item.subtitle ?? ''}`));

    const dashboardItems = [
      { id: 'overview', title: 'Overview', subtitle: 'System analytics and highlights', route: '/dashboard' },
      { id: 'stats', title: 'Stats Summary', subtitle: 'Performance indicators', route: '/dashboard' },
    ].filter((item) => matchesQuery(`${item.title} ${item.subtitle ?? ''}`));

    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, items: dashboardItems },
      { id: 'resources', label: 'Resources', icon: FileText, items: resourceItems },
      { id: 'users', label: 'Users', icon: Users, items: userItems },
      { id: 'tasks', label: 'Tasks', icon: ClipboardList, items: taskItems },
      { id: 'forum', label: 'Forum', icon: MessageCircle, items: forumItems },
      { id: 'notices', label: 'Notices', icon: Bell, items: noticeItems },
      { id: 'roles', label: 'Roles', icon: Shield, items: roleItems },
      { id: 'data', label: 'Data', icon: Database, items: baseDataItems },
      { id: 'communication', label: 'Communication', icon: MessageSquare, items: communicationItems },
      { id: 'settings', label: 'Settings', icon: Settings, items: settingsItems },
    ];
  }, [normalizedQuery]);

  return (
    <header className="h-[72px] bg-white flex items-center justify-between px-0 sticky top-0 z-10 border-b border-slate-100">
      <div className="flex min-w-0 flex-1 items-center">
        <button 
          onClick={toggleSidebar}
          className="ml-0 rounded-lg p-2.5 text-[#1E3A8A] transition-colors hover:bg-slate-50"
        >
          <svg width="26" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line y1="1.375" x2="15" y2="1.375" stroke="#143481" strokeWidth="2.75"/>
            <line x1="0.0195313" y1="17.875" x2="20.0195" y2="17.875" stroke="#143481" strokeWidth="2.75"/>
            <line x1="0.0195313" y1="9.875" x2="27.0195" y2="9.875" stroke="#143481" strokeWidth="2.75"/>
          </svg>
        </button>
        
        <div className="relative ml-auto mr-[78px] hidden h-[47px] w-[553px] md:block">
          <input 
            type="text" 
            placeholder="Search ..." 
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              if (!showSearchModal) {
                setShowSearchModal(true);
              }
            }}
            onFocus={() => setShowSearchModal(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                setShowSearchModal(true);
              }
            }}
            className="h-[47px] w-full rounded-[7px] border border-slate-200 bg-white px-5 pr-11 text-[15px] font-light outline-none placeholder:text-slate-300 shadow-[0px_10px_28px_rgba(20,52,129,0.09)]"
          />
          <button
            type="button"
            onClick={() => setShowSearchModal(true)}
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-50"
            aria-label="Open search"
          >
            <Search size={19} />
          </button>
        </div>
      </div>

      <div className="flex h-full items-center gap-6 pr-3">
        <div className="relative flex items-center" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-300 transition-colors hover:text-slate-500"
          >
            <Bell size={25} strokeWidth={1.6} />
            <span className="absolute right-0.5 top-0 flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 border-white bg-red-500 text-[10px] font-text leading-none text-white">
              4
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-[416px] bg-white rounded-lg shadow-lg border border-slate-200 z-50 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 bg-[var(--color-primary)] px-5 py-4 text-white">
                <h3 className="font-semibold text-[18px]">Notifications</h3>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="rounded p-1 transition-colors hover:bg-white/10"
                >
                  <X size={20} className="text-white/80" />
                </button>
              </div>
              
              <div className="max-h-[494px] overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id}
                    onClick={() => handleNavigate(notification.page)}
                    className="cursor-pointer border-b border-slate-100 p-5 transition-colors hover:bg-[var(--color-primary)]/5 last:border-b-0"
                  >
                    <div className="flex gap-4">
                      <div className="text-[31px]">{notification.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2.5">
                          <div>
                            <p className="font-semibold text-[15px] text-slate-900">{notification.title}</p>
                            <p className="mt-1 text-[13px] text-slate-600">{notification.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[12px] text-slate-400">{notification.time}</span>
                          <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-[12px] font-medium text-white">
                            {notification.page}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-slate-100 text-center">
                <button className="text-[14px] font-medium text-[var(--color-primary)] hover:opacity-80">
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="relative flex items-center gap-4 pl-2" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex cursor-pointer items-center gap-4 transition-opacity hover:opacity-80"
          >
<div className="text-right hidden sm:block">
  <p className="text-[18px] font-text leading-5 text-[#143481]">{userName}</p>
  <p className="mt-0.5 text-[13px] font-semibold leading-4 text-slate-400">{userEmail}</p>
</div>
            <img
              src="/icons/profile_icon.svg"
              className="h-[60px] w-[60px] rounded-full border-2 border-[var(--color-primary)] bg-white object-cover shadow-sm"
              alt="Profile"
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 w-[290px] bg-white rounded-lg shadow-lg border border-slate-200 z-50">
              <div className="p-5 border-b border-slate-100">
                <p className="font-semibold text-[15px] text-slate-900">{userName}</p>
              </div>
              
              <div className="p-3">
                <button
                  onClick={() => handleNavigate('Account Information')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[14px] text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <User size={19} />
                  <span>Profile</span>
                </button>
                
                <button
                  onClick={() => handleNavigate('Settings')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[14px] text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <Settings size={19} />
                  <span>Settings</span>
                </button>

                <div className="border-t border-slate-100 my-3"></div>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    // Handle logout
                    localStorage.clear();
                    window.location.href = '/login';
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[14px] text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={19} />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <GlobalSearchModal
        isOpen={showSearchModal}
        query={searchQuery}
        groups={searchGroups}
        onQueryChange={setSearchQuery}
        onClose={() => setShowSearchModal(false)}
        onSelectResult={(route) => {
          navigate(route);
          setShowSearchModal(false);
        }}
      />
    </header>
  );
}
