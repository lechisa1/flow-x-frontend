import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  
  // Checking auth
  const isAuthenticated = !!localStorage.getItem('userName');
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    // h-screen here provides the 100% height context for the whole app
    <div className="flex h-screen w-full bg-[#F1F5F9] overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        {/* CRITICAL: Removed h-screen from child pages. 
          The 'flex-1' here tells the content to take up exactly 
          the remaining space below the Header.
        */}
        <main className="flex-1 flex flex-col min-h-0 relative overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}