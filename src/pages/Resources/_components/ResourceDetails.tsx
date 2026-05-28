import React from 'react';
import { getResourceIconPath, type ResourceEntry } from '../_data/resourceConfig';
import { resourcesService } from '../../../api/services';

type ResourceDetailsProps = {
  resource: ResourceEntry;
  onDelete?: () => void;
};

export default function ResourceDetails({ resource, onDelete }: ResourceDetailsProps) {
  const handleDownload = async () => {
    if (resource.fileId) {
      try {
        const blob = await resourcesService.downloadFile(resource.fileId);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = resource.fileName || 'download';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (err) {
        console.error('Download failed:', err);
      }
    }
  };

  // Right-hand document preview and actions for the selected resource.
  return (
    <div className="flex min-h-[550px] w-full flex-col rounded-[10px] border border-slate-200 bg-white shadow-none">
      <div className="mx-6 mt-[9px] rounded-[7px] bg-[var(--color-primary)] px-4 py-[15px] font-title text-[22px] font-medium leading-6 text-white">
        Document Details
      </div>
        

      <div className="flex-1 px-4 pb-8 pt-[44px]">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-[176px] w-[163px]">
            <img
              src={getResourceIconPath(resource.type)}
              alt={resource.type}
              className="absolute left-1/2 top-0 h-[163px] w-[141px] -translate-x-1/2 object-contain"
            />
          </div>

          <h3 className="mt-[20px] w-full text-left font-title text-[20px] font-normal leading-6 text-slate-800">
            {resource.title}.{resource.type}
          </h3>
          <p className="mt-2 w-full text-left text-[19px] leading-6 text-slate-400">{resource.size}</p>

          <div className="mt-[29px] flex w-full items-center justify-start gap-1">
            <button 
              onClick={handleDownload}
              className="-ml-2 inline-flex h-[34px] shrink-0 items-center justify-start gap-1 rounded-[6px] bg-[var(--color-primary)] px-3 text-[16px] font-medium text-white transition-colors hover:opacity-95"
            >
              <img src="/icons/download_icon.svg" alt="Download" className="h-[18px] w-[18px] object-contain" />
            </button>
            <div
              aria-hidden
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] border border-slate-200 text-[var(--color-primary)] pointer-events-none"
            >
              <img src="/icons/share_icon.svg" alt="Share" className="h-[18px] w-[18px] object-contain text-[var(--color-primary)]" />
            </div>
            <button
              type="button"
              onClick={onDelete}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] border border-slate-200 text-red-500 transition-colors hover:bg-red-50"
            >
              <img src="/icons/delete_icon.svg" alt="Delete" className="h-[18px] w-[18px] object-contain text-red-500" />
            </button>
          </div>
        </div>

        <div className="mt-[60px]">
          <h4 className="mb-4 px-2 font-title text-[21px] font-normal leading-6 text-[var(--color-primary)]">Access Control</h4>
          <div className="rounded-[12px] border border-[var(--color-primary)] bg-[#F8FAFC] px-4 py-4">
            <div className="flex items-start gap-3">
              <img src="/icons/restricted_access_icon.svg" alt="Restricted Access" className="mt-0.5 h-[22px] w-[22px] shrink-0 object-contain" />
              <div>
                <div className="text-[17px] font-normal text-[var(--color-primary)]">Restricted Access</div>
                <p className="mt-3 text-[14px] leading-5 text-[var(--color-primary)]">
                  Only authorized users can view this document
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
