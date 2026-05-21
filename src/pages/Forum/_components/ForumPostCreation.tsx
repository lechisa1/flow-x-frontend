import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Upload,
  X,
  Paperclip,
  ImagePlus,
  Tag,
  BookOpen,
  Save,
  Send,
  ChevronDown,
} from 'lucide-react';
import { CATEGORIES } from './forumData';

interface ForumPostCreationProps {
  onCancel: () => void;
  onSubmit: (data: any, files: File[]) => void;
}

const POST_CATEGORIES = CATEGORIES.filter((c) => c !== 'All');

export default function ForumPostCreation({ onCancel, onSubmit }: ForumPostCreationProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  /* ── cover image ── */
  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverImage(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  /* ── attachments ── */
  const addFiles = (files: FileList | null) => {
    if (!files) return;
    setAttachments((prev) => [...prev, ...Array.from(files)]);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const removeAttachment = (i: number) =>
    setAttachments((prev) => prev.filter((_, idx) => idx !== i));

  /* ── submit ── */
  const handleSubmit = (draft: boolean) => {
    if (!title.trim() || !description.trim()) return;
    onSubmit({ title, category, description, draft }, attachments);
  };

  const canSubmit = title.trim().length > 5 && description.trim().length > 10;

  return (
    <div className="w-full max-w-6xl p-6">

      {/* ── Top bar ── */}
      <div className="sticky top-0 z-20 bg-white border rounded-lg w-7xl">
        <div className="w-full px-6 py-3 flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#143481] hover:text-[#143481] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Feed
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSubmit(true)}
              className="flex items-center gap-1.5 border border-gray-300 bg-white text-gray-700 text-sm font-semibold px-4 py-2 rounded-full hover:bg-gray-50 transition-colors"
            >
              <Save size={14} />
              Save Draft
            </button>
            <button
              onClick={() => handleSubmit(false)}
              disabled={!canSubmit}
              className={`flex items-center gap-1.5 text-sm font-bold px-5 py-2 rounded-full transition-all ${canSubmit
                ? 'bg-[#143481] text-white hover:bg-[#0f266a] shadow-sm'
                : 'bg-blue-900/40 text-gray-100 cursor-not-allowed'
                }`}
            >
              <Send size={14} />
              Request Post
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="w-full mt-6 flex gap-6 items-start">

        {/* ══ LEFT: Main form ══ */}
        <div className="flex-1 w-2/3 bg-white rounded-lg border p-4">

          {/* Page title */}
          <div className="mb-6">
            <h1 className="text-xl font-extrabold tracking-tight">New Post</h1>
            <p className="text-sm text-gray-500 mt-1">
              Share knowledge, start a discussion, or ask the community.
            </p>
          </div>

          {/* Cover image */}
          <div className="mb-6">
            {coverPreview ? (
              <div className="relative rounded-xl overflow-hidden group">
                <img
                  src={coverPreview}
                  alt="Cover"
                  className="w-full h-52 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => coverInputRef.current?.click()}
                    className="bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 hover:bg-gray-100 transition-colors"
                  >
                    <ImagePlus size={14} /> Change
                  </button>
                  <button
                    onClick={() => { setCoverImage(null); setCoverPreview(null); }}
                    className="bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 hover:bg-red-600 transition-colors"
                  >
                    <X size={14} /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="w-full h-48 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-[#143481] hover:text-[#143481] transition-colors group"
              >
                <ImagePlus size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-semibold">Add a cover image</span>
                <span className="text-xs text-gray-400">PNG, JPG, WEBP · recommended 1200×628</span>
              </button>
            )}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverChange}
            />
          </div>

          {/* Title */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-[#143481] uppercase tracking-widest mb-2">
              Forum Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your post a clear, engaging title…"
              className="w-full border-2 border-gray-300 rounded-md p-2 px-4 text-sm text-gray-900 pb-3 transition-colors"
            />
          </div>

          {/* Category */}
          <div className="mb-5 relative">
            <label className="block text-xs font-bold text-[#143481] uppercase tracking-widest mb-2">
              Category
            </label>
            <button
              type="button"
              onClick={() => setCatOpen((o) => !o)}
              className={`w-full flex items-center justify-between px-4 py-2 border-2 rounded-md text-sm font-semibold transition-colors ${category
                ? 'border-[#143481] text-gray-800'
                : 'border-gray-300 text-gray-600'
                } hover:border-[#143481]`}
            >
              <span className="flex items-center gap-2">
                <Tag size={15} className={category ? 'text-[#143481]' : 'text-gray-600'} />
                {category || 'Select a category…'}
              </span>
              <ChevronDown
                size={16}
                className={`text-gray-400 transition-transform ${catOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {catOpen && (
              <div className="absolute left-0 top-full mt-1.5 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-30 overflow-hidden">
                <div className="py-1 max-h-56 overflow-y-auto">
                  {POST_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setCategory(cat); setCatOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${category === cat
                        ? 'bg-indigo-50 text-[#143481] font-bold'
                        : 'text-gray-700 hover:bg-gray-50 font-medium'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Description / Body */}
          <div className="mb-1">
            <label className="block text-xs font-bold text-[#143481] uppercase tracking-widest mb-2">
              Content <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write your post here… Share your ideas, insights, or questions."
              rows={12}
              className="w-full px-4 py-3.5 border-2 border-gray-300 rounded-md text-[0.93rem] leading-relaxed text-gray-800 placeholder-gray-400 outline-none focus:border-[#143481] resize-y transition-colors"
            />
            <p className="text-right text-[0.72rem] text-gray-300 mt-1">
              {description.length} characters
            </p>
          </div>

          {/* Attachments */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-[#143481] uppercase tracking-widest mb-2">
              Attachments
            </label>

            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer border-2 border-dashed rounded-xl px-6 py-8 flex flex-col items-center gap-2 transition-colors ${isDragging
                ? 'border-[#143481] bg-gray-200'
                : 'border-gray-300 hover:border-[#143481] hover:bg-gray-50/60'
                }`}
            >
              <Upload size={22} className={isDragging ? 'text-[#143481]' : 'text-gray-400'} />
              <p className="text-sm font-semibold text-gray-500">
                Drag files here or <span className="text-[#143481]">browse</span>
              </p>
              <p className="text-xs text-gray-400">Images, PDF, DOC · up to 10 MB each</p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />

            {attachments.length > 0 && (
              <div className="mt-3 space-y-2">
                {attachments.map((file, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-white border border-gray-100 rounded-lg px-4 py-2.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Paperclip size={14} className="text-[#143481] shrink-0" />
                      <span className="text-sm text-gray-700 font-medium truncate">{file.name}</span>
                      <span className="text-xs text-gray-400 shrink-0">
                        {(file.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(i)}
                      className="ml-3 text-gray-300 hover:text-red-500 transition-colors shrink-0"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ══ RIGHT: Sidebar ══ */}
        <aside className="w-1/3 shrink-0 sticky top-20 hidden lg:block">
          <div className="bg-white border rounded-lg p-5 shadow-sm space-y-5">

            <div className="flex items-center gap-2 text-[#143481]">
              <BookOpen size={18} />
              <h3 className="font-bold text-base">Forum Rules & Tips</h3>
            </div>

            <div className="space-y-4 text-sm">
              <div className="border-l-[3px] border-[#143481] pl-3">
                <p className="font-bold text-gray-800 mb-0.5">Start with a strong title</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  A clear, specific title gets 3× more reads than a vague one.
                </p>
              </div>
              <div className="border-l-[3px] border-[#143481] pl-3">
                <p className="font-bold text-gray-800 mb-0.5">Pick the right category</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Categorised posts appear in filtered feeds and reach the right audience.
                </p>
              </div>
              <div className="border-l-[3px] border-[#143481] pl-3">
                <p className="font-bold text-gray-800 mb-0.5">Add a cover image</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Posts with cover images receive significantly more engagement.
                </p>
              </div>
              <div className="border-l-[3px] border-[#143481] pl-3">
                <p className="font-bold text-gray-800 mb-0.5">Be constructive</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Disagreement is welcome — attack ideas, never people.
                </p>
              </div>
            </div>

            <div className="bg-blue-400/15 rounded-lg p-3.5 border border-blue-400/30">
              <p className="text-sm font-bold text-[#143481] mb-1">Review policy</p>
              <p className="text-xs text-[#143481] leading-relaxed">
                All posts are reviewed before publication to ensure quality and relevance.
              </p>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
