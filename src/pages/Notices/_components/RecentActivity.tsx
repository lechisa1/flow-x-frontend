import React from 'react';
import { Plus, Bell, User } from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
}

const activities: Activity[] = [
  {
    id: '1',
    title: 'New notice created',
    time: '2 hours ago',
    icon: <Plus size={14} className="text-white" />,
    iconBg: 'bg-blue-600',
  },
  {
    id: '2',
    title: 'System maintenance announced',
    time: '5 hours ago',
    icon: <Bell size={14} className="text-white" />,
    iconBg: 'bg-green-600',
  },
  {
    id: '3',
    title: 'Research guidelines updated',
    time: '1 day ago',
    icon: <User size={14} className="text-white" />,
    iconBg: 'bg-purple-600',
  },
];

export default function RecentActivity() {
  return (
    <div className="mt-6">
      <h4 className="text-lg font-bold text-[#143481] mb-3">Recent Activity</h4>
      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-none ${activity.iconBg}`}>
              {activity.icon}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-700">{activity.title}</div>
              <div className="text-xs text-gray-500">{activity.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
