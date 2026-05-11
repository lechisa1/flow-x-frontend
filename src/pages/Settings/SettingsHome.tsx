import React from 'react';
import { ChevronRight } from 'lucide-react';
import { settingsSections, SettingsView } from './settingsConfig';

export default function SettingsHome({ onNavigate }: { onNavigate: (view: SettingsView) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {settingsSections.map((item) => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center justify-between gap-6 hover:shadow-md transition-all"
          >
            {/* Each card opens a specific settings section. */}
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon size={20} className="text-[var(--color-primary)]" />
                </div>
                <h2 className="text-xl font-semibold text-[var(--color-primary)]">{item.title}</h2>
              </div>
              <p className="mt-2 text-base font-medium opacity-70">{item.subtitle}</p>
            </div>
            <ChevronRight size={20} className="text-[var(--color-primary)] shrink-0" />
          </button>
        ))}
    </div>
  );
}
