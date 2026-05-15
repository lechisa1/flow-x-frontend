import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard,
  MessageSquare,
  CheckSquare,
  Megaphone,
  UsersRound,
  FileText,
  UserCog,
  ShieldCheck,
  Database,
  Settings,
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const loc = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Messages', path: '/communication', icon: MessageSquare },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Notices', path: '/notices', icon: Megaphone },
    { name: 'Forum', path: '/forum', icon: UsersRound },
    { name: 'Resource Management', path: '/resources', icon: FileText },
    { name: 'User Management', path: '/users', icon: UserCog },
    { name: 'Role Management', path: '/roles', icon: ShieldCheck },
    { name: 'Base Data', path: '/data', icon: Database },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className={`${
      isOpen ? 'w-[319px]' : 'w-[88px]'
    } flex h-screen shrink-0 flex-col bg-white transition-all duration-300 ease-in-out`}>
      
      {/* Branding */}
      <div className={`flex h-[130px] shrink-0 items-center justify-center overflow-hidden ${
        isOpen ? 'px-8' : 'px-3'
      }`}>
        <img
          src="/icons/flowx_logo.svg"
          alt="FlowX logo"
          className={`max-w-none object-contain transition-all duration-300 ease-in-out ${
            isOpen ? 'h-[92px] w-[260px]' : 'h-[42px] w-[66px]'
          }`}
        />
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 space-y-[16px] overflow-y-auto px-[15px] pt-[14px]">
        {menuItems.map((item) => {
          const isActive = loc.pathname === item.path || loc.pathname.startsWith(`${item.path}/`);
          const Icon = item.icon;

          return (
            <Link 
              key={item.path}
              to={item.path} 
              className={`group flex h-[40px] items-center rounded-[3px] transition-colors ${
                isOpen ? 'gap-[24px] px-[18px]' : 'justify-center px-0'
              } ${
                isActive 
                  ? 'bg-[#183887] text-white' 
                  : 'text-[#8D8D8D] hover:bg-[#F5F7FC] hover:text-[#183887]'
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.45}
                className="shrink-0"
              />
              {isOpen && (
                <span className="text-[17px] font-normal leading-none tracking-[0px]">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Profile (bottom) */}
      <div className="shrink-0 px-[15px] pb-6">
        <div className={`flex items-center gap-3 rounded-md px-2 py-2 transition-colors ${isOpen ? 'hover:bg-[#F5F7FC]' : 'justify-center'}`}>
          <img
            src="/icons/profile_icon.svg"
            alt="Profile"
            className={`h-[40px] w-[40px] rounded-full object-cover ${isOpen ? '' : 'mx-auto'}`}
          />

          {isOpen && (
            <div className="min-w-0">
              <p className="truncate text-[14px] font-medium text-[#173D90]">Solomon Kassahun</p>
              <p className="text-[12px] text-[#8D8D8D]">solomon.kassahun@aii.gov.et</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
