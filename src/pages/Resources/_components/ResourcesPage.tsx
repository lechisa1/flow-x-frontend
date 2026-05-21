import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ConfirmDeleteModal from '../../Data/ConfirmDeleteModal';
import ResourceCard from './ResourceCard';
import ResourceDetails from './ResourceDetails';
import ResourceUploadModal from './ResourceUploadModal';
import {
  formatFileSize,
  getResourceTypeFromFileName,
  nextResourceId,
  RESOURCE_TYPE_OPTIONS,
  type ResourceEntry,
  type ResourceType,
} from '../_data/resourceConfig';
import { RESOURCE_MOCK } from '../_data/resourceMock';

type SortMode = 'none' | 'date' | 'alphabet' | 'type';
type EditForm = Pick<ResourceEntry, 'title' | 'summary' | 'type' | 'tags'>;

export default function ResourcesPage() {
  const [resources, setResources] = useState<ResourceEntry[]>(RESOURCE_MOCK);
  const [selectedResource, setSelectedResource] = useState<ResourceEntry | null>(RESOURCE_MOCK[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('none');
  const [typeFilter, setTypeFilter] = useState<ResourceType | 'ALL'>('ALL');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<ResourceEntry | null>(null);
  const [resourceToDelete, setResourceToDelete] = useState<ResourceEntry | null>(null);

  const getUpdatedMinutes = (value: string) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized || normalized === 'just now') return 0;

    const match = normalized.match(/(\d+)\s*(minute|hour|day|week|month|year)s?\s*ago/);
    if (!match) return Number.MAX_SAFE_INTEGER;

    const amount = Number(match[1]);
    const unit = match[2];
    const minutesByUnit: Record<string, number> = {
      minute: 1,
      hour: 60,
      day: 60 * 24,
      week: 60 * 24 * 7,
      month: 60 * 24 * 30,
      year: 60 * 24 * 365,
    };

    return amount * (minutesByUnit[unit] ?? Number.MAX_SAFE_INTEGER);
  };

  const filteredResources = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const matches = resources.filter((resource) => {
      const matchesType = typeFilter === 'ALL' || resource.type === typeFilter;
      if (!matchesType) return false;
      if (query === '') return true;

      return [resource.title, resource.summary]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });

    return [...matches].sort((first, second) => {
      if (sortMode === 'date') {
        return getUpdatedMinutes(first.updated) - getUpdatedMinutes(second.updated);
      }

      if (sortMode === 'alphabet') {
        return first.title.localeCompare(second.title);
      }

      if (sortMode === 'type') {
        return first.type.localeCompare(second.type) || first.title.localeCompare(second.title);
      }

      return 0;
    });
  }, [resources, searchTerm, sortMode, typeFilter]);

  const deleteResource = (resourceId: number) => {
    setResources((current) => {
      const nextResources = current.filter((resource) => resource.id !== resourceId);

      if (selectedResource?.id === resourceId) {
        setSelectedResource(nextResources[0] ?? null);
      }

      return nextResources;
    });
  };

  const updateResource = (resourceId: number, form: EditForm) => {
    setResources((current) =>
      current.map((resource) =>
        resource.id === resourceId
          ? {
              ...resource,
              ...form,
              tags: form.tags || undefined,
              updated: 'Just now',
            }
          : resource
      )
    );
    setSelectedResource((current) =>
      current?.id === resourceId
        ? {
            ...current,
            ...form,
            tags: form.tags || undefined,
            updated: 'Just now',
          }
        : current
    );
    setEditingResource(null);
  };

  const handleUploadSubmit = (form: {
    title: string;
    category: string;
    division: string;
    tags: string;
    description: string;
    file: File | null;
  }) => {
    const nextResource: ResourceEntry = {
      id: nextResourceId(resources),
      title: form.title,
      summary: form.description || 'New resource added from the upload form.',
      size: formatFileSize(form.file?.size),
      author: 'You',
      updated: 'Just now',
      type: getResourceTypeFromFileName(form.file?.name),
      fileName: form.file?.name,
    };

    setResources((prev) => [nextResource, ...prev]);
    setSelectedResource(nextResource);
    setIsUploadOpen(false);
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--color-dashboard-bg)] animate-in fade-in duration-500 overflow-x-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1600px] grid-cols-1 xl:grid-cols-[minmax(0,1fr)_400px] gap-6 px-4 lg:px-6 py-6">
        {/* LEFT SECTION */}
        <section className="min-w-0 overflow-hidden">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="font-title text-[26px] font-semibold leading-6 text-[var(--color-primary)]">
                Resource Management
              </h1>

              <p className="mt-1 max-w-[430px] text-[12px] font-normal leading-[17px] text-slate-800">
                
              </p>
            </div>

            <button
              onClick={() => setIsUploadOpen(true)}
              className="inline-flex h-[42px] items-center justify-center gap-3 rounded-[8px] bg-[var(--color-primary)] px-[17px] text-[15px] font-bold text-white shadow-[0px_10px_24px_rgba(20,52,129,0.12)] transition-colors hover:opacity-95"
            >
              <img
                src="/icons/upload_icon.png"
                alt="upload icon"
                className="h-[32px] w-[42px] object-contain ml-[-4px]"
              />
              Upload
            </button>
          </div>

          <div className="mt-10">
            {/* HEADER */}
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
              <div className="flex items-center gap-2.5">
                <img
                  src="/icons/folder_icon.svg"
                  alt="Folder"
                  className="h-[18px] w-[18px]"
                />

                <h2 className="font-title text-[21px] font-semibold leading-none text-slate-800">
                  All Resources
                </h2>

                <span className="ml-3 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-red-50 text-[16px] font-semibold text-red-500">
                  {filteredResources.length}
                </span>
              </div>

              {/* CONTROLS */}
              <div className="xl:ml-auto flex flex-wrap items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by Title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-[32px] w-[180px] rounded-[6px] border border-slate-100 bg-white pl-3 pr-7 text-[11px] outline-none placeholder:text-slate-300 shadow-sm focus:border-slate-200"
                  />

                  <Search
                    size={12}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <label className="relative inline-flex h-[32px] items-center rounded-[5px] bg-white pl-3.5 pr-2 shadow-sm transition-colors hover:bg-slate-50">
                  <img
                    src="/icons/sort_icon .svg"
                    alt=""
                    className="pointer-events-none mr-1.5 h-[15px] w-[15px] object-contain"
                  />
                  <select
                    value={sortMode}
                    onChange={(event) => setSortMode(event.target.value as SortMode)}
                    className="h-full appearance-none bg-transparent pr-5 text-[12px] font-bold text-[var(--color-primary)] outline-none"
                    aria-label="Sort documents"
                  >
                    <option value="none">Sort Document</option>
                    <option value="none">None</option>
                    <option value="date">By date</option>
                    <option value="alphabet">By alphabet</option>
                    <option value="type">By type</option>
                  </select>
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[var(--color-primary)]">v</span>
                </label>

                <label className="relative inline-flex h-[32px] items-center rounded-[8px] bg-[var(--color-primary)] px-4 text-white transition-colors hover:opacity-95">
                  <select
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value as ResourceType | 'ALL')}
                    className="h-full appearance-none bg-transparent pr-5 text-[12px] font-bold text-white outline-none"
                    aria-label="Filter by file type"
                  >
                    {RESOURCE_TYPE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value} className="text-slate-800">
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-white">v</span>
                </label>
              </div>
            </div>

            {/* RESOURCE GRID - FIXED 3 COLUMNS */}
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="min-w-0">
                    <ResourceCard
                    resource={resource}
                    isSelected={selectedResource?.id === resource.id}
                    onClick={() => setSelectedResource(resource)}
                    onEdit={() => {
                      setSelectedResource(resource);
                      setEditingResource(resource);
                    }}
                    onDelete={() => setResourceToDelete(resource)}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="min-w-0 xl:sticky xl:top-4 self-start">
          {selectedResource ? (
            <ResourceDetails
              resource={selectedResource}
              onDelete={() => setResourceToDelete(selectedResource)}
            />
          ) : (
            <div className="flex min-h-[300px] items-center justify-center rounded-[10px] border border-slate-200 bg-white text-[14px] text-slate-400">
              No resource selected
            </div>
          )}
        </aside>
      </div>

      <ResourceUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSubmit={handleUploadSubmit}
      />

      {editingResource && (
        <EditResourceModal
          resource={editingResource}
          onClose={() => setEditingResource(null)}
          onSubmit={(form) => updateResource(editingResource.id, form)}
        />
      )}

      <ConfirmDeleteModal
        isOpen={resourceToDelete !== null}
        title="Delete Resource"
        message={`Are you sure you want to delete "${resourceToDelete?.title ?? 'this resource'}"?`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onCancel={() => setResourceToDelete(null)}
        onConfirm={() => {
          if (resourceToDelete) {
            deleteResource(resourceToDelete.id);
          }
          setResourceToDelete(null);
        }}
      />
    </div>
  );
}

function EditResourceModal({
  resource,
  onClose,
  onSubmit,
}: {
  resource: ResourceEntry;
  onClose: () => void;
  onSubmit: (form: EditForm) => void;
}) {
  const [form, setForm] = useState<EditForm>({
    title: resource.title,
    summary: resource.summary,
    type: resource.type,
    tags: resource.tags ?? '',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1.5px]">
      <div className="w-full max-w-[560px] overflow-hidden rounded-[18px] bg-[#F5F6F8] shadow-[0_24px_70px_rgba(15,23,42,0.2)] animate-in zoom-in duration-200">
        <div className="flex items-center justify-between bg-[var(--color-primary)] px-6 py-4 text-white">
          <h2 className="font-title text-[17px] font-semibold leading-none">Edit Resource</h2>
          <button onClick={onClose} className="rounded-full text-white/95 transition-opacity hover:opacity-80" aria-label="Close edit modal">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-5 px-7 pb-7 pt-7">
          <div className="space-y-2">
            <label className="block text-[14px] font-medium text-slate-600">Title</label>
            <input
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              className="h-[45px] w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 text-[14px] text-slate-700 outline-none focus:border-slate-300"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[14px] font-medium text-slate-600">File type</label>
            <select
              value={form.type}
              onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as ResourceType }))}
              className="h-[46px] w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 text-[14px] text-slate-700 outline-none focus:border-slate-300"
            >
              {RESOURCE_TYPE_OPTIONS.filter((option) => option.value !== 'ALL').map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-[14px] font-medium text-slate-600">Description</label>
            <textarea
              value={form.summary}
              onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
              rows={3}
              className="w-full resize-none rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 py-3 text-[14px] text-slate-700 outline-none focus:border-slate-300"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[14px] font-medium text-slate-600">Tags</label>
            <input
              value={form.tags ?? ''}
              onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
              className="h-[46px] w-full rounded-[8px] border border-transparent bg-[#E9EAEC] px-4 text-[14px] text-slate-700 outline-none focus:border-slate-300"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 px-7 pb-7">
          <button
            onClick={onClose}
            className="h-[40px] min-w-[96px] rounded-[10px] border border-slate-400 bg-[#F1F2F3] px-5 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={() => onSubmit(form)}
            className="h-[40px] min-w-[96px] rounded-[10px] bg-[var(--color-primary)] px-5 text-[14px] font-semibold text-white shadow-md shadow-blue-900/10 transition-colors hover:opacity-95"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
