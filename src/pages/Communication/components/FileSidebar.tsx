import React from 'react';
import { FileItem } from '../../../types/chattypes';

interface FileSidebarProps {
  files: FileItem[];
}

export const FileSidebar: React.FC<FileSidebarProps> = ({ files }) => {
  /**
   * List of extensions that have a corresponding SVG icon in /public/icons/
   * e.g., /icons/pdf_icon.svg
   */
  const supportedCustomIcons = ['pdf', 'docx', 'doc', 'jpg', 'png', 'svg', 'xlsx', 'txt', 'zip'];

  const getFileIconPath = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    
    // Check if we have a specific icon for this extension
    if (supportedCustomIcons.includes(extension)) {
      return `/icons/${extension}_icon.svg`;
    }
    
    // Default fallback icon
    return '/icons/file_icon.svg';
  };

  return (
    <div className="w-72 bg-white rounded-[32px] border border-gray-100 shadow-sm flex flex-col overflow-hidden shrink-0 font-jost h-full">
      {/* Header Section */}
      <div className="p-6 border-b border-gray-50 shrink-0">
        <h3 className="text-lg font-text text-[#143481]">Resources</h3>
        <p className="text-xs text-gray-400 font-text tracking-widest uppercase">Shared Files</p>
      </div>
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar pb-6">
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 opacity-20 border-2 border-dashed border-slate-100 rounded-[24px] mt-2">
            <img 
              src="/icons/file_icon.svg" 
              alt="No files" 
              className="w-10 h-10 mb-2" 
            />
            <p className="text-[10px] font-text uppercase tracking-[0.2em]">Empty Library</p>
          </div>
        ) : (
          files.map((file) => (
            <div 
              key={file.id} 
              className="group flex items-center justify-between gap-3 p-3 rounded-[22px] hover:bg-[#F8F9FB] border-2 border-transparent hover:border-[#1B388A]/5 transition-all cursor-pointer shadow-sm"
              onClick={() => file.url && window.open(file.url, '_blank')}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                {/* ICON CONTAINER */}
                <div className="w-10 h-10 bg-[#F8FAFF] rounded-[12px] flex items-center justify-center shrink-0 border border-blue-50 group-hover:scale-105 transition-transform">
                  <img 
                    src={getFileIconPath(file.name)} 
                    alt={file.name} 
                    className="w-6 h-6 object-contain"
                    // Final fallback if the file path logic fails or icon is missing
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/icons/file_icon.svg';
                    }}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-text text-[#143481] truncate capitalize">
                    {file.name.split('.')[0]}
                  </p>
                  <p className="text-[10px] text-gray-400 font-black capitalize tracking-wider">
                    {file.size} • {file.name.split('.').pop()?.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Action Icon */}
              <div className="shrink-0 pr-1 opacity-40 group-hover:opacity-100 transition-opacity">
                <img 
                  src="/icons/eye_icon.svg" 
                  alt="View" 
                  className="w-4 h-4"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};