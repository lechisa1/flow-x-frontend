import React, { useState } from 'react';
import ExpertView from './_components/ExpertView';
import ManagerNoticePanel from './_components/ManagerNoticePanel';

export default function Notices() {
  const [viewMode, setViewMode] = useState<'expert' | 'manager'>('expert');

  return (
    <div className="h-[calc(100vh-200px)] rounded-lg m-5">
      {/* ── Page Header ── */}
      <div className="flex justify-between items-center pb-4">
        <h1 className="text-2xl font-title font-semibold text-[#143481]">Notices</h1>

        {/* Expert / Manager Tab Toggle */}
        <div
          className="flex items-center rounded-xl p-1 gap-1"
          style={{ background: 'rgba(20,52,129,0.08)', border: '1px solid rgba(20,52,129,0.12)' }}
        >
          {(['expert', 'manager'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-5 py-[7px] rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                viewMode === mode
                  ? 'bg-[#143481] text-white shadow-md'
                  : 'text-[#143481] hover:bg-white/60'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* ── Views ── */}
      {viewMode === 'expert'  && <ExpertView />}
      {viewMode === 'manager' && <ManagerNoticePanel />}
    </div>
  );
}
