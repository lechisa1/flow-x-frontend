import React from 'react';
// Change '../ui/NoticeCard' to '../../components/ui/NoticeCard'
import { NoticeCard } from '../../components/ui/NoticeCard';
export const NoticeSection: React.FC = () => {
  return (
    <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
      <h3 className="font-text text-slate-700 mb-6">Latest Notices</h3>
      <div className="space-y-4">
        <NoticeCard title="Maintenance" tag="Urgent" color="bg-red-600" text="Maintenance at 2 AM." time="2h ago" bg="bg-red-50" />
        <NoticeCard title="New AI Policy" tag="Info" color="bg-[#143481]" text="Updated guidelines." time="5h ago" bg="bg-blue-50" />
      </div>
    </div>
  );
};