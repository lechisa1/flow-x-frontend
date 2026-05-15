import React from 'react';

interface FileCardProps {
  name: string;
  extension: string;
  url?: string;
}

export const FileCard: React.FC<FileCardProps> = ({ name, extension, url }) => {
  const handleView = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const getFileIcon = (ext: string) => {
    switch (ext.toLowerCase()) {
      case 'pdf':
        return { path: '/icons/pdf_icon.svg', bg: 'bg-[#FFF5F5]' };
      case 'docx':
      case 'doc':
        return { path: '/icons/docx_icon.svg', bg: 'bg-[#F0F4FF]' };
      case 'jpg':
      case 'png':
      case 'svg':
        return { path: '/icons/image_icon.svg', bg: 'bg-[#FFF9F0]' };
      default:
        return { path: '/icons/file_icon.svg', bg: 'bg-slate-50' };
    }
  };

  const style = getFileIcon(extension);

  return (
    <div 
      onClick={handleView}
      className="flex items-center justify-between p-2 bg-[#F8F9FB] rounded-[22px] border-2 border-transparent hover:border-[#1B388A]/5 transition-all cursor-pointer group shadow-sm font-jost w-full min-w-0"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* ICON CONTAINER */}
        <div className={`w-12 h-12 ${style.bg} rounded-[10px] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 overflow-hidden`}>
          <img 
            src={style.path} 
            alt={extension} 
            className="w-20 h-20 object-contain" 
          />
        </div>

        {/* File Details */}
        <div className="min-w-0 flex-1">
          <h4 className="text-[14px] font-text text-[#143481] truncate leading-tight mb-0.5 capitalize">
            {name.split('.')[0]}
          </h4>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-tight truncate">
            {extension} File
          </p>
        </div>
      </div>

      {/* Action Icon */}
      <div className="pr-3 shrink-0 ml-2">
        <img 
          src="/icons/eye_icon.svg" 
          alt="View" 
          className="w-4 h-4 text-[#143481] "
        />
      </div>
    </div>
  );
};