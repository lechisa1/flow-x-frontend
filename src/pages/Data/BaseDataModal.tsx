import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

type BaseDataModalProps = {
  isOpen: boolean;
  title: string;
  primaryLabel: string;
  mode?: 'create' | 'edit' | 'view';
  onClose: () => void;
  onSubmit: (data: { title: string; description: string }) => void;
  initialValue?: { title?: string; description?: string };
};

export default function BaseDataModal({
  isOpen,
  title,
  primaryLabel,
  mode = 'create',
  onClose,
  onSubmit,
  initialValue,
}: BaseDataModalProps) {
  const [form, setForm] = useState({ title: '', description: '' });

  useEffect(() => {
    if (!isOpen) return;
    setForm({ title: initialValue?.title || '', description: initialValue?.description || '' });
  }, [isOpen, initialValue?.title, initialValue?.description]);

  if (!isOpen) return null;

  const isView = mode === 'view';

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden animate-in zoom-in duration-200">
        <div className="p-6 flex justify-between items-start border-b border-slate-50">
          <div>
            <h2 className="text-lg font-bold font-title text-[var(--color-primary)]">{title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[var(--color-primary)]">Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="Enter Title"
                readOnly={isView}
                className={`w-full px-4 py-3 rounded-xl outline-none border border-slate-100 focus:ring-2 focus:ring-blue-500/20 ${
                  isView ? 'bg-slate-50 text-slate-500 cursor-default' : 'bg-[#F9FAFB]'
                }`}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[var(--color-primary)]">Description</label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="any description..."
                readOnly={isView}
                className={`w-full px-4 py-3 rounded-xl outline-none border border-slate-100 focus:ring-2 focus:ring-blue-500/20 resize-none ${
                  isView ? 'bg-slate-50 text-slate-500 cursor-default' : 'bg-[#F9FAFB]'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-10">
            <button
              onClick={onClose}
              className="px-10 py-2.5 border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors"
            >
              {isView ? 'Close' : 'Cancel'}
            </button>
            {!isView && (
              <button
                onClick={() => onSubmit({ title: form.title.trim(), description: form.description.trim() })}
                className="px-12 py-2.5 bg-[var(--color-primary)] text-white rounded-xl font-bold hover:opacity-95 transition-all shadow-lg shadow-blue-900/20"
              >
                {primaryLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

