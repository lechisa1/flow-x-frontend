import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import MainLayout from './components/layout/MainLayout';

// Public Pages
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';

// Protected Pages
import Dashboard from './pages/Dashboard/Dashboard';
import Communication from './pages/Communication';
import Tasks from './pages/Tasks';
import Notices from './pages/Notices';
import Forum from './pages/Forum';
import ForumPostDetail from './pages/Forum/_components/ForumPostDetail';
import Resources from './pages/Resources';
import Users from './pages/Users';
import Roles from './pages/Roles';
import Data from './pages/Data';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* PROTECTED ROUTES (Wrapped in MainLayout) */}
        <Route element={<MainLayout />}>
          {/* Core Operations */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:id" element={<ForumPostDetail />} />
          <Route path="/resources" element={<Resources />} />

          {/* Administration & System (Professional Ordering) */}
          <Route path="/users" element={<Users />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/data" element={<Data />} />
          <Route path="/data/:baseDataKey" element={<Data />} />
          <Route path="/settings" element={<Settings />} />

          {/* Root Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* CATCH-ALL: Redirects any unknown URL to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;