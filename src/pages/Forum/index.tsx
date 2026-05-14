import React, { useState } from 'react';
import { ArrowLeft, Search, LayoutGrid, List, Filter, Lightbulb, Camera, FileText, Users, MessageCircle } from 'lucide-react';
import ForumPostCard from './_components/ForumPostCard';

// Export individual components for routing
import ForumRequest from './_components/ForumRequestLanding';
import ForumRequestForm from './_components/ForumRequestForm';
import ForumRequestStatus from './_components/ForumRequestStatus';
import ForumPostCreation from './_components/ForumPostCreation';

export { ForumRequest, ForumRequestForm, ForumRequestStatus, ForumPostCreation };

export default function Forum() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data for forum posts
  const forumPosts = [
    {
      id: '1',
      title: 'Auto-expiry explained',
      description: 'Understanding the auto-expiry functionality and how it affects your forum posts and discussions.',
      author: 'John Smith',
      isExpert: true,
      isVerified: true,
      category: 'Machine Learning',
      date: 'March 15, 2026',
      views: 245,
      upvotes: 12,
      comments: 8,
      status: 'published' as const,
      isPinned: true,
      expiresDays: 30,
      icon: <Lightbulb size={20} />
    },
    {
      id: '2',
      title: 'Camera Settings Guide',
      description: 'Best practices for configuring camera settings in different lighting conditions.',
      author: 'Sarah Johnson',
      isExpert: false,
      isVerified: false,
      category: 'General',
      date: 'March 14, 2026',
      views: 189,
      upvotes: 8,
      comments: 5,
      status: 'published' as const,
      icon: <Camera size={20} />
    },
    {
      id: '3',
      title: 'Documentation Updates',
      description: 'Recent changes to the documentation and how to access the latest version.',
      author: 'Mike Wilson',
      isExpert: true,
      isVerified: true,
      category: 'Maintenance',
      date: 'March 13, 2026',
      views: 156,
      upvotes: 6,
      comments: 3,
      status: 'published' as const,
      expiresDays: 15,
      icon: <FileText size={20} />
    },
    {
      id: '4',
      title: 'Community Guidelines',
      description: 'Updated community guidelines and best practices for forum participation.',
      author: 'Emily Davis',
      isExpert: false,
      isVerified: false,
      category: 'General',
      date: 'March 12, 2026',
      views: 312,
      upvotes: 18,
      comments: 12,
      status: 'pending' as const,
      icon: <Users size={20} />
    },
    {
      id: '5',
      title: 'API Integration Tips',
      description: 'Tips and tricks for integrating third-party APIs with your applications.',
      author: 'David Brown',
      isExpert: true,
      isVerified: true,
      category: 'Machine Learning',
      date: 'March 11, 2026',
      views: 428,
      upvotes: 24,
      comments: 15,
      status: 'published' as const,
      icon: <MessageCircle size={20} />
    }
  ];

  const categories = ['all', 'Machine Learning', 'General', 'Maintenance'];
  const statuses = ['all', 'published', 'pending'];

  const filteredPosts = forumPosts.filter(post => {
    const categoryMatch = categoryFilter === 'all' || post.category === categoryFilter;
    const statusMatch = statusFilter === 'all' || post.status === statusFilter;
    return categoryMatch && statusMatch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500 bg-[#F8FAFC] min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="text-[#1E3A8A] hover:bg-slate-50 p-2 rounded-lg transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#1E3A8A]">Community Discussions</h1>
            <p className="text-sm text-slate-500">Ideas · Knowledge · Collaborative Intelligence</p>
          </div>
        </div>
        <button className="bg-[#1E3A8A] hover:bg-[#142a63] text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-md shadow-blue-900/10">
          + New Post
        </button>
      </div>

      {/* Filters and View Controls */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 capitalize">Category</span>
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 capitalize">Status</span>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white text-[#1E3A8A] shadow-sm' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white text-[#1E3A8A] shadow-sm' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Forum Posts */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-700">All Forum Lists</h2>
        
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredPosts.map(post => (
              <ForumPostCard key={post.id} {...post} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPosts.map(post => (
              <ForumPostCard key={post.id} {...post} />
            ))}
          </div>
        )}

        {filteredPosts.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-sm text-center">
            <p className="text-slate-400 italic">No forum posts found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
