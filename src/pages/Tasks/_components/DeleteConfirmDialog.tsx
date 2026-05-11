import React from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  taskTitle: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmDialog({
  isOpen,
  taskTitle,
  onCancel,
  onConfirm,
}: DeleteConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(3px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div className="bg-white rounded-2xl w-full max-w-[400px] shadow-2xl overflow-hidden animate-in">
        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-red-400 to-red-600 w-full" />

        <div className="px-8 py-7 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-red-50 border-4 border-red-100 flex items-center justify-center mb-4">
            <AlertTriangle size={28} className="text-red-500" strokeWidth={2} />
          </div>

          <h3 className="text-[18px] font-bold text-gray-800 mb-2">Delete Task?</h3>
          <p className="text-[13px] text-gray-500 leading-relaxed max-w-[280px]">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-gray-700">"{taskTitle}"</span>?
            This action cannot be undone.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 px-8 pb-7">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-[13px] font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-[13px] font-bold hover:bg-red-600 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
