import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { categoriesService, organizationService } from '../../../api/services';
import type { Category } from '../../../api/types/resource.types';

type ResourceUploadModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    category: string;
    division: string;
    tags: string;
    description: string;
    file: File | null;
  }) => void;
};

const initialForm = {
  title: '',
  category: '',
  division: '',
  tags: '',
  description: '',
  file: null as File | null,
};

const renderOrgNodeOptions = (nodes: any[]): React.ReactNode[] => {
  return nodes.map((node) => (
    <option key={node.org_node_id} value={node.org_node_id}>
      {node.node_name}
    </option>
  ));
};

export default function ResourceUploadModal({ isOpen, onClose, onSubmit }: ResourceUploadModalProps) {
  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orgNodes, setOrgNodes] = useState<any[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    setForm(initialForm);
    fetchCategories();
    fetchOrgNodes();
  }, [isOpen]);

  const fetchCategories = async () => {
    try {
      const data = await categoriesService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchOrgNodes = async () => {
    try {
      const data = await organizationService.getTree();
      setOrgNodes(data);
    } catch (err) {
      console.error('Failed to fetch org nodes:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1.5px]">
      <div className="w-full max-w-[610px] overflow-hidden rounded-[26px] bg-[#F5F6F8] shadow-[0_24px_70px_rgba(15,23,42,0.2)] animate-in zoom-in duration-200">
        {/* Modal header keeps the title and close button compact. */}
        <div className="flex items-center justify-between bg-[var(--color-primary)] px-6 py-4 text-white">
          <h2 className="font-title text-[17px] font-semibold leading-none">Upload New Resource</h2>
          <button onClick={onClose} className="rounded-full text-white/95 transition-opacity hover:opacity-80" aria-label="Close modal">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* The form captures the metadata that becomes the new resource card. */}
        <div className="space-y-5 px-9 pb-7 pt-8">
          <div className="space-y-2.5">
            <label className="block text-[14px] font-medium text-slate-600">Title*</label>
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Title of the document"
              className="h-[48px] w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 text-[14px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2.5">
              <label className="block text-[14px] font-medium text-slate-600">Document Category</label>
              <div className="relative">
                <select
                  value={form.category}
                  onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="h-[48px] w-full appearance-none rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 pr-9 text-[14px] text-slate-500 outline-none focus:border-slate-300"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.category_id} value={category.category_id}>
                      {category.category_name}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-slate-500">▼</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="block text-[14px] font-medium text-slate-600">Organization Node</label>
              <div className="relative">
                <select
                  value={form.division}
                  onChange={(e) => setForm((prev) => ({ ...prev, division: e.target.value }))}
                  className="h-[48px] w-full appearance-none rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 pr-9 text-[14px] text-slate-500 outline-none focus:border-slate-300"
                >
                  <option value="">Select Node</option>
                  {renderOrgNodeOptions(orgNodes)}
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-slate-500">▼</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="block text-[14px] font-medium text-slate-600">Tags (comma separated)</label>
            <input
              value={form.tags}
              onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
              placeholder="Eg. guideline, proposal..."
              className="h-[48px] w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 text-[14px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
            />
          </div>

          <div className="space-y-2.5">
            <label className="block text-[14px] font-medium text-slate-600">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Eg. details here"
              rows={2}
              className="w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 py-3 text-[14px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300 resize-none"
            />
          </div>

          <div className="space-y-2.5">
            <label className="block text-[14px] font-medium text-slate-600">Upload file</label>
            <label className="flex min-h-[54px] cursor-pointer items-center gap-5 rounded-[10px] border border-dashed border-slate-400 bg-white px-4 py-2">
              <input
                type="file"
                className="hidden"
                onChange={(e) => setForm((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
              />
              <span className="inline-flex h-[38px] items-center rounded-[8px] border border-slate-300 bg-[#ECEDEE] px-4 text-[14px] text-slate-800">
                Choose File
              </span>
              <span className="truncate text-[14px] text-slate-700">{form.file ? form.file.name : 'No File Chosen'}</span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-5 px-9 pb-9 pt-1">
          <button
            onClick={onClose}
            className="h-[40px] min-w-[100px] rounded-[10px] border border-slate-400 bg-[#F1F2F3] px-5 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={() => onSubmit(form)}
            className="h-[40px] min-w-[100px] rounded-[10px] bg-[var(--color-primary)] px-5 text-[14px] font-semibold text-white shadow-md shadow-blue-900/10 transition-colors hover:opacity-95"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}