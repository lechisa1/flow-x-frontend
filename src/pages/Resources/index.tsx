import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import ResourceCard from './ResourceCard';
import ResourceDetails from './ResourceDetails';
import ResourceUploadModal from './ResourceUploadModal';
import {
  formatFileSize,
  getResourceTypeFromFileName,
  nextResourceId,
  type ResourceEntry,
} from './resourceConfig';
import { RESOURCE_MOCK } from './resourceMock';


export default function Resources() {
  const [resources, setResources] = useState<ResourceEntry[]>(RESOURCE_MOCK);
  const [selectedResource, setSelectedResource] = useState<ResourceEntry>(RESOURCE_MOCK[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Filter the visible resource cards by title or summary as the user types.
  const filteredResources = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return resources.filter((resource) => {
      if (query === '') return true;

      return [resource.title, resource.summary]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [resources, searchTerm]);

  const handleUploadSubmit = (form: {
    title: string;
    category: string;
    division: string;
    tags: string;
    description: string;
    file: File | null;
    // Turn the upload form into a new resource card and select it immediately.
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
    <div className="-m 8 min-h-[calc(100vh-72px)] bg-[#FBFBFC] animate-in fade-in duration-500">
      <div className="grid min-h-[calc(100vh-72px)] grid-cols-[minmax(1100px,1100px)_10px_416px]">
        <section className="pl-[21px] pr-4 pt-[25px]">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-title text-[22px] font-semibold leading-6 text-[var(--color-primary)]">Resource Management</h1>
              <p className="mt-1 max-w-[430px] text-[12px] font-normal leading-[17px] text-slate-800">
                Central public repository • All resources are immediately available to everyone
              </p>
            </div>
            <button
              onClick={() => setIsUploadOpen(true)}
              className="mr-[-6px] mt-[10px] inline-flex h-[42px] items-center gap-3 rounded-[8px] bg-[var(--color-primary)] px-[17px] text-[15px] font-bold text-white shadow-[0px_10px_24px_rgba(20,52,129,0.12)] transition-colors hover:opacity-95"
            >
              <img src="/icons/upload_icon.png" alt="" className="h-[32px] w-[42px] object-contain" />
              Upload
            </button>
          </div>

          <div className="mt-[45px]">
            <div className="flex h-[39px] items-center">
              <div className="flex items-center gap-2.5">
                <img src="/icons/folder_icon.svg" alt="Folder" className="h-[18px] w-[18px]" />
                <h2 className="font-title text-[21px] font-semibold leading-none text-slate-800">All Resources</h2>
                <span className="ml-[16px] inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-red-50 text-[16px] font-semibold text-red-500">
                  {filteredResources.length}
                </span>
              </div>

              <div className="ml-auto -mt-[30px] translate-x-[4px] flex items-center gap-2.5">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by Title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-[28px] w-[161px] rounded-[6px] border border-slate-100 bg-white pl-3 pr-7 text-[11px] outline-none placeholder:text-slate-300 shadow-sm focus:border-slate-200"
                  />
                  <Search size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>
                <button className="inline-flex h-[28px] items-center gap-1.5 rounded-[5px] bg-white px-3.5 text-[12px] font-bold text-[var(--color-primary)] shadow-sm transition-colors hover:bg-slate-50">
                  <img src="/icons/sort_icon .svg" alt="" className="h-[15px] w-[15px] object-contain" />
                  Sort Document
                </button>
                <button className="inline-flex h-[28px] items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 text-[12px] font-bold text-white transition-colors hover:opacity-95">
                  All types
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>

            <div className="mt-[28px] grid w-[1060px] grid-cols-3 gap-x-[20px] gap-y-[20px]">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isSelected={selectedResource.id === resource.id}
                  onClick={() => setSelectedResource(resource)}
                />
              ))}
            </div>
          </div>
        </section>

        <div aria-hidden="true" />

        <aside className="min-h-[calc(100vh-72px)] self-stretch translate-x-[50px] pt-[30px] pr-[0px]">
          <ResourceDetails resource={selectedResource} />
        </aside>
      </div>

      <ResourceUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onSubmit={handleUploadSubmit} />
    </div>
  );
}
