import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, MessageSquare, CheckSquare, Bell, 
  Users, ShieldCheck, Database, Settings, FileText, LogOut,
  Hash 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const loc = useLocation();
  const navigate = useNavigate();
  const userName = "Solomon";

  const menuItems = [
    /* GROUP 1: MAIN OPERATIONS */
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18}/> },
    
    /* GROUP 2: WORKFLOW & COMMUNICATION */
    { name: 'Messages', path: '/communication', icon: <MessageSquare size={18}/> },
    { name: 'Tasks', path: '/tasks', icon: <CheckSquare size={18}/> },
    { name: 'Notices', path: '/notices', icon: <Bell size={18}/> },
    { name: 'Forum', path: '/forum', icon: <Hash size={18}/> },
    { name: 'Resources', path: '/resources', icon: <FileText size={18}/> },
    
    /* GROUP 3: ADMINISTRATION */
    { name: 'User Management', path: '/users', icon: <Users size={18}/> },
    { name: 'Role Management', path: '/roles', icon: <ShieldCheck size={18}/> },
    { name: 'Base Data', path: '/data', icon: <Database size={18}/> },
    { name: 'Settings', path: '/settings', icon: <Settings size={18}/> },
  ];

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.clear();
    navigate('/login', { replace: true });
  };

  return (
    <aside className={`${
      isOpen ? 'w-64' : 'w-20'
    } bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 z-50 transition-all duration-300 ease-in-out`}>
      
      {/* Branding - Logo Only */}
      <div className={`p-66 mb-2 overflow-hidden shrink-0 flex items-center ${!isOpen ? 'justify-center' : ''}`}>
        <Link to="/dashboard" className="flex items-center">
          <img 
            src="/icons/flowx_logo.svg" 
            alt="FlowX Logo" 
            className={`${isOpen ? 'h-100' : 'h-50'} w-auto object-contain transition-all duration-300`}
          />
        </Link>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = loc.pathname === item.path;
          const isManagementStart = item.name === 'User Management';

          return (
            <React.Fragment key={item.path}>
              {isOpen && isManagementStart && (
                <div className="pt-4 pb-2 px-4 text-[9px] font-black text-slate-300 capitalize tracking-widest">
                  Administration
                </div>
              )}
              <Link 
                to={item.path} 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all group ${
                  isActive 
                    ? 'bg-[#143481] text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-[#143481]'
                } ${!isOpen ? 'justify-center' : ''}`}
              >
                <span className="shrink-0">{item.icon}</span>
                {isOpen && <span className="text-sm font-bold">{item.name}</span>}
              </Link>
            </React.Fragment>
          );
        })}
      </nav>

      {/* User Card & Logout */}
      <div className="p-4 mt-auto border-t border-slate-50 space-y-4">
        <div className={`flex items-center gap-3 p-3 rounded-xl bg-[#F0F4FF] ${!isOpen ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-lg bg-[#143481] flex items-center justify-center text-white text-[10px] font-bold shrink-0">
            {userName.substring(0, 2).toUpperCase()}
          </div>
          {isOpen && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black text-[#143481] truncate">{userName}</span>
              <span className="text-[9px] font-bold text-slate-400 capitalize">System Admin</span>
            </div>
          )}
        </div>

        <button 
          onClick={handleLogout}
          className={`flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-all text-sm font-black w-full ${!isOpen ? 'justify-center' : ''}`}
        >
          <LogOut size={18} strokeWidth={2.5} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}