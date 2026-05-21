import React, { useState } from 'react';
import { ArrowLeft, Upload, X, Paperclip } from 'lucide-react';

export default function ForumPostCreation() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: ''
  });
  
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Post submitted:', formData, attachments);
    
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button className="text-[#1E3A8A] hover:bg-white/50 p-2 rounded-lg transition-colors backdrop-blur-sm">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-[#1E3A8A]">Post Creation</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              {/* Title + Category row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-slate-50"
                    placeholder="title of the Forum"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-slate-50 text-slate-600"
                  >
                    <option value="">e.g., Task, Idea, Issue, Knowledge Sharing</option>
                    <option value="Technology & Society">Technology &amp; Society</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Community">Community</option>
                    <option value="General">General</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={16}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  placeholder="Write your post content in detail..."
                />
              </div>

              {/* Attachments */}
              <div>
                <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                  Attachments
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="mx-auto mb-2 text-slate-400" size={24} />
                    <p className="text-sm text-slate-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-slate-400 mt-1">Images, PDF, DOC up to 10MB</p>
                  </label>
                </div>

                {/* Attached Files */}
                {attachments.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Paperclip size={16} className="text-slate-400" />
                          <span className="text-sm text-slate-700">{file.name}</span>
                          <span className="text-xs text-slate-400">({(file.size / 1024).toFixed(1)} KB)</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                  onClick={() => console.log('Draft saved:', formData)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                  Save Draft
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#1E3A8A] text-white rounded-lg font-bold hover:bg-[#142a63] transition-colors"
                >
                  submit
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Required Fields Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-6">
            <h3 className="font-bold text-slate-800 mb-4">Required Fields Information</h3>
            
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-bold text-slate-700 mb-1">Request for Forum Creation</h4>
                <p className="text-sm text-slate-600">
                  All required fields must be completed to create your forum post.
                </p>
              </div>

              <div className="border-l-4 border-amber-500 pl-4">
                <h4 className="font-bold text-slate-700 mb-1">Title</h4>
                <p className="text-sm text-slate-600">
                  Provide a clear and descriptive title for your forum post.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-bold text-slate-700 mb-1">Category</h4>
                <p className="text-sm text-slate-600">
                  Posts will be automatically categorized based on content.
                </p>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">Posting Guidelines:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Be respectful and constructive</li>
                  <li>• Provide relevant and accurate information</li>
                  <li>• Use appropriate formatting</li>
                  <li>• Include relevant attachments if needed</li>
                </ul>
              </div>

              <div className="mt-4 p-4 bg-amber-50 rounded-lg">
                <h4 className="font-bold text-amber-800 mb-2">Note:</h4>
                <p className="text-sm text-amber-700">
                  Posts will be reviewed before publication to ensure quality and relevance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
