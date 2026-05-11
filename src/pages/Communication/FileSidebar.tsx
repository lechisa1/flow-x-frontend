import React from 'react';
import { FileText, ImageIcon, Eye } from 'lucide-react';
import { FileItem } from './types';

interface FileSidebarProps {
  files: FileItem[];
}

export const FileSidebar: React.FC<FileSidebarProps> = ({ files }) => (
  <aside className="w-[320px] bg-[#F1F5F9] flex flex-col shrink-0 px-2 pb-2">
    <div className="flex-1 bg-white rounded-[24px] shadow-sm flex flex-col overflow-hidden border border-gray-100">
      <div className="px-6 py-6 shrink-0 border-b border-gray-50">
        <h3 className="text-base font-bold text-[#143481]">Shared Files ({files.length})</h3>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        {files.map((file, i) => {
          const isImage = file.type.match(/jpg|jpeg|png/i);
          return (
            <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFF] group border border-transparent hover:border-blue-100 transition-all">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  {isImage ? <ImageIcon className="text-orange-500" size={18} /> : <FileText className="text-blue-600" size={18} />}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-[#143481] truncate">{file.name}</p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase">{file.size}</p>
                </div>
              </div>
              <button onClick={() => file.url && window.open(file.url, '_blank')} className="w-8 h-8 flex items-center justify-center text-[#143481] opacity-0 group-hover:opacity-100 transition-all">
                <Eye size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  </aside>
);