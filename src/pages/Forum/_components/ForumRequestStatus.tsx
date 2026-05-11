import React from 'react';
import { ArrowLeft, Search, FileText, MessageCircle, Upload, CheckCircle, Clock } from 'lucide-react';

interface ForumRequestStatusProps {
  requestStatus: 'pending' | 'accepted' | 'rejected';
  onBack: () => void;
  onUploadAgain: () => void;
  onComment: () => void;
}

export default function ForumRequestStatus({ 
  requestStatus, 
  onBack, 
  onUploadAgain, 
  onComment 
}: ForumRequestStatusProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="text-[#1E3A8A] hover:bg-white/50 p-2 rounded-lg transition-colors backdrop-blur-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-[#1E3A8A]">Forum Request</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* My Forum Request */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search Category"
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Request Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">My Forum Request</h2>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    requestStatus === 'accepted' 
                      ? 'bg-green-100 text-green-700' 
                      : requestStatus === 'pending'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {requestStatus === 'accepted' ? 'Accepted' : requestStatus === 'pending' ? 'Pending' : 'Rejected'}
                  </span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                requestStatus === 'accepted' 
                  ? 'bg-green-100' 
                  : requestStatus === 'pending'
                  ? 'bg-amber-100'
                  : 'bg-red-100'
              }`}>
                {requestStatus === 'accepted' ? (
                  <CheckCircle className="text-green-600" size={24} />
                ) : (
                  <Clock className="text-amber-600" size={24} />
                )}
              </div>
            </div>

            {/* Request Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Request ID</p>
                  <p className="font-bold text-slate-800">#FR-2026-0847</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Date</p>
                  <p className="font-bold text-slate-800">March 15, 2026</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">By</p>
                  <p className="font-bold text-slate-800">Ashenafi Girma</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Category</p>
                  <p className="font-bold text-slate-800">ML</p>
                </div>
              </div>

              {/* Attachment */}
              <div className="border-t pt-4">
                <p className="text-sm text-slate-500 mb-2">Attachment</p>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg">
                  <FileText className="text-blue-600" size={20} />
                  <div className="flex-1">
                    <p className="font-medium text-slate-700">CV</p>
                    <p className="text-xs text-slate-500">245 KB</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Check File
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Request Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-6">
            <h3 className="font-bold text-slate-800 mb-4">Request Information</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Request ID</p>
                <p className="font-bold text-slate-800">#FR-2026-0847</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-slate-500 mb-2">Description</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  This forum is focused on discussing the latest developments in machine learning, 
                  artificial intelligence, and data science. We aim to create a collaborative space 
                  for researchers, practitioners, and enthusiasts to share knowledge, ask questions, 
                  and explore innovative ideas in the field.
                </p>
              </div>

              <div className="border-t pt-4">
                <button 
                  onClick={onUploadAgain}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  <Upload size={16} />
                  Upload Again
                </button>
              </div>

              <div className="border-t pt-4">
                <button 
                  onClick={onComment}
                  className="w-full flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-4 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                >
                  <MessageCircle size={16} />
                  Comment
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">Status Update</h4>
                <p className="text-sm text-blue-700">
                  {requestStatus === 'accepted' 
                    ? 'Your forum request has been approved! You can now start creating posts and engaging with the community.'
                    : requestStatus === 'pending'
                    ? 'Your request is currently under review. You will receive an email notification once a decision has been made.'
                    : 'Unfortunately, your request was not approved. Please review the requirements and submit again.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
