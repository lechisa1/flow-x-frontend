import React from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { AccessStatus } from '../../types/chattypes';

interface AccessGateProps {
  status: AccessStatus;
  onRequest: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({ status, onRequest }) => (
  <div className="h-screen w-full bg-[#F8F9FA] flex items-center justify-center p-6">
    <div className="flex flex-col items-center gap-10 animate-in fade-in zoom-in duration-300">
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 bg-[#F59E0B] rounded-full flex items-center justify-center text-white font-semibold shadow-lg">!</div>
        <h2 className="text-[#F59E0B] text-2xl font-medium tracking-tight">You don't have messaging access yet.</h2>
      </div>

      {status === 'locked' ? (
        <button 
          onClick={onRequest} 
          className="flex items-center gap-3 bg-[#143481] text-white px-10 py-4 rounded-xl shadow-2xl hover:scale-105 transition-transform active:scale-95"
        >
          <Mail size={20} />
          <span className="font-semibold">Request Messaging Access</span>
        </button>
      ) : (
        <div className="flex items-center gap-3 bg-[#E8F3ED] border border-[#D1E7DD] px-10 py-4 rounded-xl">
          <CheckCircle2 size={24} className="text-[#198754]" />
          <span className="text-[#198754] font-semibold">Request sent! Wait for admin approval.</span>
        </div>
      )}
    </div>
  </div>
);