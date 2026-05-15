import React, { useState, useMemo, useEffect } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { mockUsers, UserRecord } from './userData';
import UserModal from './UserModal';
import DataTable from '../../components/common/DataTable';

export default function Users() {
  const [users, setUsers] = useState<UserRecord[]>(mockUsers);
  const [searchTerm] = useState(''); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  
  // 1. Logic for delete confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // 2. Pagination logic (used in DataTable below)
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  // Calculate total pages for the DataTable
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  
  const handleSave = (newData: Partial<UserRecord>) => {
    if (selectedUser) {
      setUsers(prev => prev.map(u => 
        u.id === selectedUser.id ? { ...u, ...newData } as UserRecord : u
      ));
      setToast({ message: 'User updated successfully', type: 'success' });
    } else {
      const newUser = { ...newData, id: `u-${Date.now()}`, status: 'Active' } as UserRecord;
      setUsers(prev => [newUser, ...prev]);
      setToast({ message: 'User created successfully', type: 'success' });
    }
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      setUsers(prev => prev.filter(u => u.id !== deleteConfirmId));
      setDeleteConfirmId(null);
      setToast({ message: 'User deleted successfully', type: 'success' });
    }
  };

  const columns = [
    { header: "# No", render: (_: any, idx: number) => ((currentPage - 1) * itemsPerPage) + idx + 1 },
    { header: "User Name", render: (user: UserRecord) => <span className="font-bold text-[#1E3A8A]">{user.name}</span> },
    { header: "Phone", render: (user: UserRecord) => <span>{user.phone}</span> },
    { header: "Action", render: (user: UserRecord) => (
      <div className="flex gap-4">
        <Pencil 
          onClick={() => { setSelectedUser(user); setIsModalOpen(true); }} 
          className="w-4 h-4 cursor-pointer text-slate-400 hover:text-blue-600 transition-colors" 
        />
        <Trash2 
          onClick={() => setDeleteConfirmId(user.id)} 
          className="w-4 h-4 cursor-pointer text-red-400 hover:text-red-600 transition-colors" 
        />
      </div>
    )}
  ];

  return (
    <div className="p-6 font-jost">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 px-6 py-3 rounded-xl shadow-lg z-50 text-white font-bold transition-all ${
          toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {toast.message}
        </div>
      )}

      <DataTable 
        columns={columns} 
        data={filteredUsers} 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={setCurrentPage} 
      />

      <UserModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setSelectedUser(null); }} 
        selectedUser={selectedUser} 
        onSave={handleSave} 
      />

      {/* Delete Confirmation Overlay */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-[30px] shadow-2xl max-w-sm w-full mx-4">
            <h3 className="text-xl font-black text-[#1E3A8A] mb-2">Delete User?</h3>
            <p className="text-slate-500 font-bold mb-6">This action cannot be undone. Are you sure?</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 px-4 py-3 bg-slate-100 rounded-xl font-black text-slate-500 hover:bg-slate-200"
              >
                CANCEL
              </button>
              <button 
                onClick={handleDelete}
                className="flex-1 px-4 py-3 bg-red-500 rounded-xl font-black text-white hover:bg-red-600 shadow-md shadow-red-200"
              >
                DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}