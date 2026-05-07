import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Column<T> {
  header: string;
  render: (item: T, index: number) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function DataTable<T>({ 
  columns, 
  data, 
  currentPage, 
  totalPages, 
  onPageChange 
}: DataTableProps<T>) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden border border-slate-100 bg-white">
        <table className="w-full text-left">
          <thead className="bg-[var(--color-primary)] text-white">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className="p-4 text-sm font-bold">{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/50 transition-colors">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="p-4 text-sm">
                    {col.render(item, rowIdx)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-end items-center gap-2">
        <button 
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition-colors ${
            currentPage === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
          <button 
            key={n} 
            onClick={() => onPageChange(n)}
            className={`w-8 h-8 rounded-md text-sm font-bold transition-all ${
              n === currentPage ? 'bg-[var(--color-primary)] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {n}
          </button>
        ))}

        <button 
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition-colors ${
            currentPage === totalPages ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}