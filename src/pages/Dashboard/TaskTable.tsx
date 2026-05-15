import React from 'react';
import { MoreVertical, SlidersHorizontal } from 'lucide-react';

export const TaskTable: React.FC = () => {
  const tasks = [
    { name: "Review AI Model", author: "Dr. Abebe Kebede", role: "Deputy Director", status: "In Progress" },
    { name: "Update Docs", author: "Dr. Ashenafi Girma", role: "Director General", status: "To Do" },
  ];

  return (
    <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm overflow-x-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-text text-slate-700">Recent Tasks</h3>
        <SlidersHorizontal size={16} className="text-slate-400 cursor-pointer" />
      </div>
      <table className="w-full text-left min-w-[500px]">
        <thead>
          <tr className="text-[10px] font-black text-slate-300 uppercase border-b border-slate-50">
            <th className="pb-4">Task</th>
            <th className="pb-4">Assigned By</th>
            <th className="pb-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-xs">
          {tasks.map((task, i) => (
            <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
              <td className="py-4 text-slate-700 font-medium">{task.name}</td>
              <td className="py-4">
                <div className="text-slate-700">{task.author}</div>
                <div className="text-[9px] text-slate-400">{task.role}</div>
              </td>
              <td className="py-4 text-right"><MoreVertical size={16} className="text-slate-300 ml-auto" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};