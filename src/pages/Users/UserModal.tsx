import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Check } from 'lucide-react';
import { UserRecord, AVAILABLE_ROLES } from './userData';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Partial<UserRecord>) => void;
  selectedUser: UserRecord | null;
}

export default function UserModal({ isOpen, onClose, onSave, selectedUser }: UserModalProps) {
  // Initialize state with all keys present to avoid "uncontrolled to controlled" warnings
  const [formData, setFormData] = useState<Partial<UserRecord>>({
    name: '', 
    email: '', 
    phone: '', 
    userType: '', 
    department: '', 
    assignedRoles: [], 
    permissions: []
  });

  // Sync modal state when it opens or when a different user is selected
  useEffect(() => {
    if (isOpen) {
      if (selectedUser) {
        setFormData({ ...selectedUser });
      } else {
        setFormData({ 
          name: '', 
          email: '', 
          phone: '', 
          userType: '', 
          department: '', 
          assignedRoles: [], 
          permissions: [] 
        });
      }
    }
  }, [selectedUser, isOpen]);

  // Fixes TS7006: Added explicit string types to parameters
  const toggleRole = (role: string) => {
    const roles = formData.assignedRoles || [];
    const newRoles = roles.includes(role) 
      ? roles.filter((r: string) => r !== role) 
      : [...roles, role];
    setFormData({ ...formData, assignedRoles: newRoles });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex justify-between items-start px-8 pt-8 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1E3A8A]">{selectedUser ? 'Edit User' : 'Add User'}</h2>
            <p className="text-slate-400 text-sm">
              {selectedUser ? 'Update user information and permissions' : 'Fill the user Information carefully'}
            </p>
          </div>
          <button onClick={onClose} className="text-red-500 hover:bg-red-50 rounded-full p-1 transition-colors">
            <X className="w-8 h-8" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-8 py-4 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Row 1: Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormInput 
              label="Full Name" 
              placeholder="Enter Full Name" 
              value={formData.name || ''} 
              onChange={(v) => setFormData({...formData, name: v})} 
            />
            <FormInput 
              label="Email" 
              placeholder="example.domain@gmail.com" 
              value={formData.email || ''} 
              onChange={(v) => setFormData({...formData, email: v})} 
            />
            <FormInput 
              label="Phone Number" 
              placeholder="+251- xxx-xxx-xxx" 
              value={formData.phone || ''} 
              onChange={(v) => setFormData({...formData, phone: v})} 
            />
          </div>

          {/* Row 2: Classification */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormSelect 
              label="User type" 
              value={formData.userType || ''}
              onChange={(v) => setFormData({...formData, userType: v})}
              options={["Internal", "External"]}
            />
            <FormSelect 
              label="Department" 
              value={formData.department || ''}
              onChange={(v) => setFormData({...formData, department: v})}
              options={["IT", "Management", "Finance", "HR"]}
            />
          </div>

          {/* Row 3: Role Selection Grid */}
          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <div className="bg-slate-50/50 px-4 py-2 border-b border-slate-100 flex gap-8">
              <h3 className="text-lg font-bold text-[#1E3A8A]">Roles <span className="text-red-500">*</span></h3>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, assignedRoles: [...AVAILABLE_ROLES]})} 
                  className="text-xs font-semibold text-slate-500 hover:text-[#1E3A8A]"
                >
                  Select All
                </button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, assignedRoles: []})} 
                  className="text-xs font-semibold text-slate-500 hover:text-red-500"
                >
                  Deselect All
                </button>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4">
              {AVAILABLE_ROLES.map((role: string) => (
                <div 
                  key={role} 
                  onClick={() => toggleRole(role)} 
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    formData.assignedRoles?.includes(role) 
                      ? 'bg-[#1E3A8A] border-[#1E3A8A]' 
                      : 'border-slate-300'
                  }`}>
                    {formData.assignedRoles?.includes(role) && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-[#1E3A8A] transition-colors">
                    {role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-8 py-6 flex justify-between bg-slate-50/50 border-t border-slate-100">
          <button 
            onClick={onClose} 
            className="px-12 py-2.5 border border-[#1E3A8A] text-[#1E3A8A] font-bold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave(formData)} 
            className="px-12 py-2.5 bg-[#1E3A8A] text-white font-bold rounded-xl hover:bg-[#152e6d] transition-all shadow-lg shadow-blue-900/20"
          >
            {selectedUser ? 'Save Changes' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Sub-components for better readability
 */
const FormInput = ({ label, placeholder, value, onChange }: { 
  label: string, 
  placeholder: string, 
  value: string, 
  onChange: (v: string) => void 
}) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-[#1E3A8A]">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      placeholder={placeholder} 
      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" 
    />
  </div>
);

const FormSelect = ({ label, value, onChange, options }: { 
  label: string, 
  value: string, 
  onChange: (v: string) => void, 
  options: string[] 
}) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-[#1E3A8A]">{label}</label>
    <div className="relative">
      <select 
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm appearance-none outline-none text-slate-700 cursor-pointer focus:ring-2 focus:ring-blue-500/20"
      >
        <option value="" disabled>Select {label}</option>
        {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
    </div>
  </div>
);