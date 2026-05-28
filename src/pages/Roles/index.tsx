import React, { useState, useMemo, useEffect } from 'react';
import { Search, Eye, Pencil, Trash2, PlusCircle } from 'lucide-react';
import { RoleRecord, transformBackendRole } from './roleData';
import RoleModal from './RoleModal';
import DataTable from '../../components/common/DataTable';
import { rolesService } from '../../api/services/roles.service';

export default function Roles() {
  const [roles, setRoles] = useState<RoleRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleRecord | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoading(true);
        const response = await rolesService.getAll();
        const transformedRoles = response.map(transformBackendRole);
        setRoles(transformedRoles);
      } catch (error) {
        console.error('Failed to fetch roles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);

  const filteredRoles = useMemo(() => {
    return roles.filter(role => 
      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [roles, searchTerm]);

  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage) || 1;
  const currentTableData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredRoles.slice(start, start + itemsPerPage);
  }, [filteredRoles, currentPage]);

  const columns = [
    { 
      header: "# No", 
      render: (_: any, idx: number) => (
        <span className="text-slate-500">{(currentPage - 1) * itemsPerPage + idx + 1}</span>
      )
    },
    { 
      header: "Role Name", 
      render: (role: RoleRecord) => <span className="font-semibold text-slate-700">{role.name}</span> 
    },
    { 
      header: "Description", 
      render: (role: RoleRecord) => <span className="text-slate-500 text-sm">{role.description}</span> 
    },
    { 
      header: "Action", 
      render: (role: RoleRecord) => (
        <div className="flex gap-4 items-center">
          {/* VIEW ICON: #1E3A8A with 0.1 fill opacity */}
          <Eye 
            className="w-5 h-5 text-[#1E3A8A] cursor-pointer opacity-70 hover:opacity-100 transition-all" 
            fill="currentColor"
            fillOpacity={0.1}
          />
          
          {/* EDIT ICON: Orange-400 with scale effect */}
          <Pencil 
            onClick={() => { setSelectedRole(role); setIsModalOpen(true); }}
            className="w-4 h-4 text-[#1E3A8A]  cursor-pointer hover:scale-110 transition-transform" 
            fill="currentColor" 
          />
          
          {/* DELETE ICON: #FF4D4D with scale effect */}
          <Trash2 
            onClick={() => setRoles(prev => prev.filter(r => r.id !== role.id))}
            className="w-5 h-5 text-[#FF4D4D] cursor-pointer hover:scale-110 transition-transform" 
            fill="currentColor" 
          />
        </div>
      )
    }
  ];

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Role Management</h1>
          <p className="text-xs text-blue-300">This is the roles and permissions of the admin</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search role" 
              value={searchTerm}
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-64 outline-none focus:ring-1 focus:ring-blue-500"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          
          <button 
            onClick={() => { setSelectedRole(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#152e6d] transition-all shadow-md"
          >
            <PlusCircle className="w-4 h-4" /> Create Role
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <DataTable 
          columns={columns as any} 
          data={currentTableData} 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>

      <RoleModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        role={selectedRole}
      />
    </div>
  );
}