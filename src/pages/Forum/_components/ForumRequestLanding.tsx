import React from 'react';
import { ArrowLeft, FilePlus, Search } from 'lucide-react';

interface ForumRequestLandingProps {
  onNewRequest: () => void;
  onBrowseForum: () => void;
}

export default function ForumRequestLanding({ onNewRequest, onBrowseForum }: ForumRequestLandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <button className="text-[#1E3A8A] hover:bg-white/50 p-2 rounded-lg transition-colors backdrop-blur-sm">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-[#1E3A8A]">Forum Request</h1>
            <p className="text-sm text-blue-600 mt-1">Ideas · Knowledge · Collaborative Intelligence</p>
          </div>
        </div>
        <button 
          onClick={onBrowseForum}
          className="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-xl text-sm font-bold transition-all border border-white/30 hover:bg-white/30"
        >
          Browse Forum
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        {/* Icon */}
        <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/25">
          <div className="relative">
            <FilePlus size={48} className="text-white" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-blue-600 font-bold text-lg">+</span>
            </div>
          </div>
        </div>

        {/* New Request Button */}
        <button 
          onClick={onNewRequest}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-blue-500/25 transform hover:scale-105"
        >
          New Request
        </button>
      </div>
    </div>
  );
}
