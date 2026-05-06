import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { RoleRecord } from './roleData';

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: RoleRecord | null;
}

export default function RoleModal({ isOpen, onClose, role }: RoleModalProps) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (isOpen) setStep(1);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-3xl shadow-xl w-full transition-all duration-300 ${step === 1 ? 'max-w-md' : 'max-w-4xl'}`}>
        <div className="p-6 flex justify-between items-start border-b border-slate-50">
          <div>
            <h2 className="text-xl font-bold text-[#1E3A8A]">{role ? 'Edit Role' : 'Create Role'}</h2>
            <p className="text-xs text-slate-400">Fill the full information of the role</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Role Name *</label>
                <input type="text" placeholder="Enter role name" defaultValue={role?.name} className="w-full p-4 bg-[#F9FAFB] rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Description *</label>
                <textarea rows={4} placeholder="Enter Description" defaultValue={role?.description} className="w-full p-4 bg-[#F9FAFB] rounded-xl outline-none resize-none" />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={onClose} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-500">Cancel</button>
                <button onClick={() => setStep(2)} className="flex-1 py-3 bg-[#1E3A8A] text-white rounded-xl font-bold">Confirm</button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
               {/* Permissions Step Content */}
               <div className="grid grid-cols-3 gap-6">
                 {['User Management', 'Role', 'Department'].map(cat => (
                   <div key={cat} className="border border-slate-100 rounded-xl overflow-hidden">
                     <div className="bg-[#F8FAFC] p-3 font-bold text-sm text-[#1E3A8A] border-b">{cat}</div>
                     <div className="p-4 space-y-2">
                       {[1,2,3].map(i => (
                         <label key={i} className="flex items-center gap-2 text-xs text-slate-600">
                           <input type="checkbox" className="rounded" /> Venus PRO
                         </label>
                       ))}
                     </div>
                   </div>
                 ))}
               </div>
               <div className="flex justify-end pt-4">
                 <button onClick={onClose} className="bg-[#1E3A8A] text-white px-10 py-2 rounded-lg font-bold">
                   {role ? 'Save Changes' : 'Add'}
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}