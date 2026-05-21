import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BASE_DATA_CONFIG } from './baseDataConfig';

export default function BaseDataHome() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 p-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold font-title text-[var(--color-primary)]">Base Data Management</h1>
        <p className="text-xs text-[var(--color-primary)] opacity-90">
          This is the Base Data of the Central Admin
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {BASE_DATA_CONFIG.map((item) => (
          <div
            key={item.key}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center justify-between gap-6"
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#F0F4FF] flex items-center justify-center shrink-0">
                <item.Icon className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-black font- font-semibold text-[var(--color-primary)]">{item.name}</h2>
                <p className="text-base font-medium opacity-70">{item.description}</p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/data/${item.key}`)}
              className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-md shadow-blue-900/10 hover:opacity-95 transition-colors shrink-0"
            >
              {item.viewLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

