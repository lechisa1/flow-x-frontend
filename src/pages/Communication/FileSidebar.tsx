import React from 'react';
import { Eye } from 'lucide-react';
import { FileItem } from './types';

const RESOURCE_ICON_PATHS = {
  PDF: '/icons/pdficon.svg',
  CSV: '/icons/csv_icon.svg',
  DOCX: '/icons/docx_icon.svg',
  IMAGE: '/icons/image_icon.svg',
};

const getFileStyle = (fileName: string) => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  if (extension === 'pdf') {
    return { label: '.PDF', badgeBg: 'bg-[#FF4053]', bg: 'bg-[#FFF1F2]', icon: RESOURCE_ICON_PATHS.PDF };
  }
  if (['jpg', 'jpeg', 'png'].includes(extension || '')) {
    return { label: '.JPG', badgeBg: 'bg-[#F59E0B]', bg: 'bg-[#FFFBEB]', icon: RESOURCE_ICON_PATHS.IMAGE };
  }
  if (extension === 'csv') {
    return { label: '.CSV', badgeBg: 'bg-[#00A389]', bg: 'bg-[#E6F6F3]', icon: RESOURCE_ICON_PATHS.CSV };
  }
  return { label: '.DOCXxxxxx', badgeBg: 'bg-[#143481]', bg: 'bg-[#EFF6FF]', icon: RESOURCE_ICON_PATHS.DOCX };
};

interface FileSidebarProps {
  files: FileItem[];
}

export const FileSidebar: React.FC<FileSidebarProps> = ({ files }) => {
  return (
    <aside className="w-[380px] rounded-[32px] bg-white border border-gray-100 shadow-sm flex flex-col overflow-hidden font-nonitosans f">
      <div className="px-8 py-10 border-b border-gray-50">
        <h3 className="text-[#143481] text-[32px] leading-tight font-semibold">
          Uploaded files ({files.length} Files)
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {files.map((file, i) => {
          const style = getFileStyle(file.name);
          // Use file.id if it exists, otherwise fallback to index i
          const key = (file as any).id || i;
          
          return (
            <div 
              key={key} 
              className="flex items-center justify-between p-5 rounded-[24px] bg-[#F7F9FD] border border-transparent hover:border-[#E2E8F0] hover:bg-white transition-all group"
            >
              <div className="flex items-center gap-5 min-w-0 font-semibold">
                <div className={`relative w-20 h-20 rounded-2xl ${style.bg} flex items-center justify-center shrink-0`}>
                  <img src={style.icon} alt="" className="w-10 h-10 object-contain" />
                  <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-[10px] font-semibold text-white ${style.badgeBg} shadow-sm`}>
                    {style.label}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-[#143481] text-lg font-normal font-semibold truncate leading-tight">
                    {file.name}
                  </p>
                  <p className="text-gray-400 text-sm font-semibold mt-1 capitalize">
                    {file.size || '2.4 MB'}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => file.url && window.open(file.url, '_blank')}
                className="w-12 h-12 rounded-full flex items-center justify-center text-[#143481] hover:bg-[#F3F6FB] transition-all"
              >
                <Eye size={24} />
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
};