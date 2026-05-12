import React, { useState, useRef } from 'react';
import { X, Save, Send, Paperclip } from 'lucide-react';

const CATEGORIES = ['Event', 'HR', 'Announcement', 'IT', 'Safety', 'Library'];

interface CreateNoticeFormProps {
  onClose: () => void;
  onSubmit?: (data: NoticeFormData) => void;
  onDraft?: (data: NoticeFormData) => void;
}

export interface NoticeFormData {
  agenda: string;
  category: string;
  description: string;
  expiryDateTime: string;
  attachment: File | null;
}

export default function CreateNoticeForm({ onClose, onSubmit, onDraft }: CreateNoticeFormProps) {
  const [form, setForm] = useState<NoticeFormData>({
    agenda: '',
    category: 'Event',
    description: '',
    expiryDateTime: '2026-06-06T08:00',
    attachment: null,
  });
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof NoticeFormData, value: string | File | null) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const labelCls = 'block text-sm font-bold text-[#143481] mb-1.5';
  const inputCls =
    'w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7FA] text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#143481]/20 focus:border-[#143481] transition-all';

  return (
    <div className="flex flex-col h-fit">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">📝</span>
          <h3 className="text-xl font-bold text-[#143481] font-title">Publish new notice</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 hover:text-red-600 transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* ── Form body ── */}
      <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">

        {/* Row 1 — Agenda + Category */}
        <div className="grid grid-cols-2 gap-4">
          {/* Notice Agenda */}
          <div>
            <label className={labelCls}>
              Notice Agenda <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Title"
              value={form.agenda}
              onChange={(e) => set('agenda', e.target.value)}
              className={inputCls}
            />
          </div>

          {/* Notice Category */}
          <div>
            <label className={labelCls}>
              Notice Category <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className={`${inputCls} appearance-none pr-10 cursor-pointer`}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {/* chevron */}
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                width="14" height="14" viewBox="0 0 14 14" fill="none"
              >
                <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Row 2 — Description (left) + Expiry (right) */}
        <div className="grid grid-cols-2 gap-4 items-start">
          {/* Notice Description */}
          <div>
            <label className={labelCls}>
              Notice Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              placeholder="Description for the notice"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              className={`${inputCls} resize-none`}
            />
          </div>

          {/* Expiry date & time */}
          <div>
            <label className={labelCls}>Expiry date &amp; time</label>
            <div className="relative">
              <input
                type="datetime-local"
                value={form.expiryDateTime}
                onChange={(e) => set('expiryDateTime', e.target.value)}
                className={`${inputCls} pr-10`}
              />
              {/* calendar icon overlay */}
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                width="16" height="16" viewBox="0 0 24 24" fill="none"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Attachments */}
        <div className="rounded-xl border border-[#143481]/20 bg-[#F5F7FA] px-5 py-4">
          <div className="flex items-center gap-2 mb-3">
            <Paperclip size={15} className="text-[#143481]" />
            <span className="text-sm font-bold text-[#143481]">Attachments</span>
          </div>
          {/* file input zone */}
          <div
            className="border border-dashed border-gray-300 rounded-xl px-4 py-3 flex items-center gap-3 bg-white cursor-pointer hover:border-[#143481]/40 transition-colors"
            onClick={() => fileRef.current?.click()}
          >
            <label className="px-3 py-1.5 text-xs font-semibold border border-gray-300 rounded-md bg-white text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors whitespace-nowrap">
              Choose File
            </label>
            <span className="text-xs text-gray-400">
              {form.attachment ? form.attachment.name : 'No File Chosen'}
            </span>
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              onChange={(e) => set('attachment', e.target.files?.[0] ?? null)}
            />
          </div>
        </div>
      </div>

      {/* ── Footer buttons ── */}
      <div className="flex items-center justify-end gap-4 px-6 py-5 border-t border-slate-100 flex-shrink-0">
        <button
          onClick={() => onDraft?.(form)}
          className="flex items-center gap-2 px-7 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"
        >
          <Save size={15} />
          Save Draft
        </button>
        <button
          onClick={() => onSubmit?.(form)}
          className="flex items-center gap-2 px-10 py-2.5 rounded-xl bg-[#143481] text-white text-sm font-bold hover:bg-[#1a42a8] transition-colors shadow-md"
        >
          <Send size={15} />
          Submit Notice
        </button>
      </div>
    </div>
  );
}
