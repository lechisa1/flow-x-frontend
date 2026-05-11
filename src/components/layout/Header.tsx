import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, X, LogOut, User, Settings } from 'lucide-react';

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

export default function Header({ toggleSidebar }: HeaderProps) {
  const userName = localStorage.getItem('userName') || "Samson K.";
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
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
            className="h-[47px] w-full rounded-[7px] border border-slate-200 bg-white px-5 pr-11 text-[15px] font-light outline-none placeholder:text-slate-300 shadow-[0px_10px_28px_rgba(20,52,129,0.09)]"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
        </div>
      </div>

      <div className="flex h-full items-center gap-6 pr-3">
        <div className="relative flex items-center" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-300 transition-colors hover:text-slate-500"
          >
            <Bell size={25} strokeWidth={1.6} />
            <span className="absolute right-0.5 top-0 flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 border-white bg-red-500 text-[10px] font-bold leading-none text-white">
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
              <p className="text-[18px] font-bold leading-5 text-[#143481]">{userName}</p>
              <p className="mt-0.5 text-[13px] font-semibold leading-4 text-slate-400">Admin</p>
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
    </header>
  );
}
