import React from 'react';
import { MessageSquare, PlayCircle, Clock, Bell } from 'lucide-react';
// Change '../ui/StatCard' to '../../components/ui/StatCard'
import { StatCard } from '../../components/ui/StatCard';
export const StatSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <StatCard title="Unread Messages" val="06" trend="From 4 channels" icon={MessageSquare} />
      <StatCard title="Active Tasks" val="06" trend="+23% vs last month" icon={PlayCircle} iconColor="text-blue-500" />
      <StatCard title="Pending Review" val="06" trend="+2% vs last month" icon={Clock} />
      <StatCard title="Active Notices" val="06" trend="2 urgent" icon={Bell} />
      <StatCard title="Forum Discussions" val="06" trend="New replies today" icon={MessageSquare} />
    </div>
  );
};