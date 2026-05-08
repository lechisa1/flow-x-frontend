import React, { useState, useMemo, useEffect } from 'react';
import { Search, Eye, Pencil, Trash2, PlusCircle, ChevronDown, CheckCircle, AlertCircle } from 'lucide-react';
import { mockUsers, UserRecord, AVAILABLE_ROLES } from './userData';
import UserModal from './UserModal';
import DataTable from '../../components/common/DataTable';

export default function Users() {
  const [users, setUsers] = useState<UserRecord[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  
  // States for Notifications and Overlays
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const itemsPerPage = 5;

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === '' || user.role === roleFilter;
      const matchesName = nameFilter === '' || user.name === nameFilter;
      return matchesSearch && matchesRole && matchesName;
    });
  }, [users, searchTerm, roleFilter, nameFilter]);

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, roleFilter, nameFilter]);

  const uniqueNames = useMemo(() => {
    return Array.from(new Set(users.map(u => u.name))).sort();
  }, [users]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const currentTableData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [currentPage, filteredUsers]);

  // Action Handlers
  const confirmDelete = () => {
    if (deleteConfirmId) {
      setUsers(prev => prev.filter(u => u.id !== deleteConfirmId));
      setDeleteConfirmId(null);
      setToast({ message: "User deleted successfully", type: 'success' });
    }
  };

  const handleSave = (newData: Partial<UserRecord>) => {
    if (selectedUser) {
      setUsers(prev => prev.map(u => 
        u.id === selectedUser.id 
          ? { ...u, ...newData, role: newData.assignedRoles?.[0] || u.role } as UserRecord 
          : u
      ));
      setToast({ message: "User updated successfully", type: 'success' });
    } else {
      const newUser = { 
        ...newData, 
        id: Date.now(), 
        role: newData.assignedRoles?.[0] || 'User',
        permissions: ["Create", "Edit"] 
      } as UserRecord;
      setUsers(prev => [newUser, ...prev]);
      setToast({ message: "New user created successfully", type: 'success' });
    }
    setIsModalOpen(false);
  };

  const columns = [
    { 
      header: "# No", 
      render: (_: any, idx: number) => (currentPage - 1) * itemsPerPage + idx + 1 
    },
    { 
      header: "User Name", 
      render: (user: UserRecord) => <span className="font-bold text-[#1E3A8A]">{user.name}</span> 
    },
    { 
      header: "Phone Number", 
      render: (user: UserRecord) => <span className="text-slate-600 font-medium">{user.phone}</span> 
    },
    { 
      header: "Email", 
      render: (user: UserRecord) => <span className="text-[#1E3A8A]">{user.email}</span> 
    },
    { 
      header: "Role", 
      render: (user: UserRecord) => (
        <div>
          <div className="font-bold text-[#1E3A8A] text-xs">{user.role}</div>
          <div className="text-[10px] text-slate-400">{user.permissions.join(', ')}</div>
        </div>
      )
    },
    { 
      header: "Action", 
      render: (user: UserRecord) => (
        <div className="flex gap-4 items-center">
          <Eye 
            className="w-5 h-5 text-[#1E3A8A] cursor-pointer opacity-70 hover:opacity-100 transition-all" 
            fill="currentColor"
            fillOpacity={0.1}
          />
          <Pencil 
            onClick={() => { setSelectedUser(user); setIsModalOpen(true); }}
            className="w-4 h-4 text-[#1E3A8A] cursor-pointer hover:scale-110 transition-transform" 
            fill="currentColor" 
          />
          <Trash2 
            onClick={() => setDeleteConfirmId(user.id)}
            className="w-5 h-5 text-[#FF4D4D] cursor-pointer hover:scale-110 transition-transform" 
            fill="currentColor" 
          />
        </div>
      )
    }
  ];

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen relative">
      
      {/* SUCCESS TOAST - FULL PAGE Z-INDEX */}
      {toast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[10000] animate-in slide-in-from-top duration-300">
          <div className="bg-[#1E3A8A] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-white/10">
            <CheckCircle size={20} className="text-green-400" />
            <span className="font-medium text-sm">{toast.message}</span>
          </div>
        </div>
      )}

      {/* DELETE MODAL - FULL PAGE Z-INDEX */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[24px] p-8 max-w-sm w-full shadow-2xl animate-in zoom-in duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-2">Confirm Delete</h3>
              <p className="text-sm text-slate-500 mb-8">Are you sure you want to remove this user? This action cannot be undone.</p>
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 py-3 bg-[#FF4D4D] text-white font-bold rounded-xl shadow-lg shadow-red-100 hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER & FILTERS */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-xl font-bold text-[#1E3A8A]">User Management</h1>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search for user" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-slate-200 rounded-lg text-sm w-64 outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div className="flex items-center gap-2">
               <div className="relative">
                 <select 
                   value={nameFilter}
                   onChange={(e) => setNameFilter(e.target.value)}
                   className="appearance-none pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm text-slate-500 bg-white outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                 >
                   <option value="">Name</option>
                   {uniqueNames.map(name => <option key={name} value={name}>{name}</option>)}
                 </select>
                 <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
               </div>

               <div className="relative">
                 <select 
                   value={roleFilter}
                   onChange={(e) => setRoleFilter(e.target.value)}
                   className="appearance-none pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm text-slate-500 bg-white outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                 >
                   <option value="">Role</option>
                   {AVAILABLE_ROLES.map(role => <option key={role} value={role}>{role}</option>)}
                 </select>
                 <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
               </div>
            </div>

            <button 
              onClick={() => { setSelectedUser(null); setIsModalOpen(true); }} 
              className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#152e6d] transition-all shadow-md"
            >
              <PlusCircle className="w-4 h-4" /> Add User
            </button>
          </div>
        </div>

        {/* DATA TABLE */}
        <DataTable 
          columns={columns} 
          data={currentTableData} 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <UserModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedUser={selectedUser} 
        onSave={handleSave} 
      />
    </div>
  );
}