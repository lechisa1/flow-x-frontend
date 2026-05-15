import React from 'react';
import { Eye, Edit2, Trash2 } from 'lucide-react';

interface FileCardProps {
  name: string;
  ext: string;
  color: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const FileCard: React.FC<FileCardProps> = ({ name, ext, color, onView, onEdit, onDelete }) => (
  <div className="flex items-center justify-between gap-3 p-3 bg-[#F8F9FD] rounded-xl border border-gray-100 group hover:border-blue-200">
    <div className="flex items-center gap-3 min-w-0">
      <div className={`${color} text-white text-[9px] font-black p-2 rounded-lg w-11 h-11 flex items-center justify-center shrink-0`}>
        {ext}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-text truncate text-[#2C3E50]">{name}</p>
        <p className="text-[10px] text-gray-400">2.4 MB</p>
      </div>
    </div>

    <div className="flex items-center gap-2">
      {onView && (
        <button type="button" onClick={onView} className="text-gray-300 hover:text-blue-600 transition-colors rounded-full p-2">
          <Eye size={18} />
        </button>
      )}
      {onEdit && (
        <button type="button" onClick={onEdit} className="text-[#1A237E] hover:text-[#0b1b51] transition-colors rounded-full p-2">
          <Edit2 size={18} />
        </button>
      )}
      {onDelete && (
        <button type="button" onClick={onDelete} className="text-red-500 hover:text-red-600 transition-colors rounded-full p-2">
          <Trash2 size={18} />
        </button>
      )}
    </div>
  </div>
);

export default FileCard;
