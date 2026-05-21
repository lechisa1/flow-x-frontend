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
    // 'h-screen' and 'overflow-hidden' on the root prevents the body from scrolling
    <div className="flex h-screen w-full bg-[#F1F5F9] overflow-auto">
      <Sidebar isOpen={isSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        {/* MAIN: 'flex-1' and 'min-h-0' are the secret sauce. 
            'min-h-0' allows flex children to shrink below their content size,
            preventing the page from expanding vertically.
        */}
        <main id="main-scroll" className="flex-1 flex flex-col min-h-0 overflow-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
}