import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('userName');

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex h-screen bg-[#F1F5F9] overflow-hidden">
      {/* SIDEBAR NAVIGATION */}
      <Sidebar isOpen={isSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOP NAVIGATION HEADER */}
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        {/* MAIN CONTENT AREA - Padding removed to allow components to hit edges as per Figma */}
        <main className="flex-1 overflow-hidden relative">
          <Outlet />
        </main>

       
      </div>
    </div>
  );
}