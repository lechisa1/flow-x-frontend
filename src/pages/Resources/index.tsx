import React from 'react';

export default function Resources() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Resources</h1>
          <p className="text-sm text-slate-500">Manage and view your resources details here.</p>
        </div>
        <button className="bg-[#1E3A8A] hover:bg-[#142a63] text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-md shadow-blue-900/10">
          + Create New
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm min-h-[400px] flex items-center justify-center">
        <p className="text-slate-300 italic">Resources content coming soon...</p>
      </div>
    </div>
  );
}
