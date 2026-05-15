import React from 'react';
import { FileCard } from './FileCard';
import { FileItem } from '../../../types/chattypes';

interface ResourceSidebarProps {
  files: FileItem[];
}

export const ResourceSidebar: React.FC<ResourceSidebarProps> = ({ files }) => {
  return (
    <div className="flex flex-col font-jost h-full w-full overflow-hidden">
      {/* Header Section */}
      <div className="mb-6 pt-2 shrink-0"> 
        <h2 className="text-[#143481] font-text text-xl flex items-baseline">
          Uploaded files 
          <span className="text-slate-300 font-medium ml-2 text-[15px]">
            ({files.length})
          </span>
        </h2>
        <div className="h-1 w-12 bg-[#143481] rounded-full mt-2 opacity-10" />
      </div>
      
      {/* Scrollable File List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden space-y-3 pr-1 custom-scrollbar pb-6">
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-20 border-2 border-dashed border-slate-200 rounded-[32px]">
            <img src="/icons/file_icon.svg" alt="Empty" className="w-12 h-12 mb-2" />
            <p className="text-xs font-text uppercase tracking-widest">No Shared Resources</p>
          </div>
        ) : (
          files.map((file) => {
            const extension = file.name.split('.').pop()?.toLowerCase() || 'file';
            
            return (
              <div key={file.id} className="w-full">
                <FileCard 
                  name={file.name}
                  extension={extension}
                  url={file.url}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};