import React, { useState, useMemo, useEffect } from "react";
import {
  Pencil,
  Trash2,
  Plus,
  Search,
  UserPlus,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { UserRecord, transformBackendUser } from "./userData";
import UserModal from "./UserModal";
import DataTable from "../../components/common/DataTable";
import { usersService } from "../../api/services/auth.service";

export default function Users() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState(""); // Linked to Search Input
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const itemsPerPage = 8; // Increased for professional monitors
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await usersService.getAll();
        const transformedUsers = response.map(transformBackendUser);
        setUsers(transformedUsers);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setToast({ message: "Failed to load users", type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.role || "").toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [users, searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleSave = (newData: Partial<UserRecord>) => {
    if (selectedUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id ? ({ ...u, ...newData } as UserRecord) : u,
        ),
      );
      setToast({ message: "User updated successfully", type: "success" });
    } else {
      const newUser = {
        ...newData,
        id: `u-${Date.now()}`,
        status: "Active",
      } as UserRecord;
      setUsers((prev) => [newUser, ...prev]);
      setToast({ message: "User created successfully", type: "success" });
    }
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleDelete = async () => {
    if (deleteConfirmId) {
      try {
        await usersService.delete(deleteConfirmId);
        setUsers((prev) => prev.filter((u) => u.id !== deleteConfirmId));
        setDeleteConfirmId(null);
        setToast({ message: "User deleted successfully", type: "success" });
      } catch (error) {
        setToast({ message: "Failed to delete user", type: "error" });
        setDeleteConfirmId(null);
      }
    }
  };

  const columns = [
    {
      header: "# No",
      render: (_: any, idx: number) => (
        <span className="text-slate-400 font-medium">
          {((currentPage - 1) * itemsPerPage + idx + 1)
            .toString()
            .padStart(2, "0")}
        </span>
      ),
    },
    {
      header: "User Details",
      render: (user: UserRecord) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-800">{user.name}</span>
          <span className="text-xs text-slate-500">{user.email}</span>
        </div>
      ),
    },
    {
      header: "Role",
      render: (user: UserRecord) => (
        <span className="px-3 py-1 bg-blue-50 text-[#1E3A8A] text-xs font-bold rounded-full border border-blue-100">
          {user.role}
        </span>
      ),
    },
    {
      header: "Department",
      render: (user: UserRecord) => (
        <span className="text-slate-600 text-sm">{user.department}</span>
      ),
    },
    {
      header: "Phone",
      render: (user: UserRecord) => (
        <span className="text-slate-600 text-sm tracking-wide">
          {user.phone}
        </span>
      ),
    },
    {
      header: "Action",
      render: (user: UserRecord) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedUser(user);
              setIsModalOpen(true);
            }}
            className="p-2 hover:bg-blue-50 rounded-lg group transition-colors"
          >
            <Pencil className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
          </button>
          <button
            onClick={() => setDeleteConfirmId(user.id)}
            className="p-2 hover:bg-red-50 rounded-lg group transition-colors"
          >
            <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-jost">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 px-6 py-3 rounded-2xl shadow-2xl z-[60] text-white flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 ${
            toast.type === "success" ? "bg-emerald-500" : "bg-rose-500"
          }`}
        >
          <div className="bg-white/20 p-1 rounded-full">
            <Plus
              className={`w-4 h-4 ${toast.type === "success" ? "" : "rotate-45"}`}
            />
          </div>
          <span className="font-bold tracking-tight">{toast.message}</span>
        </div>
      )}

      {/* Professional Header Section */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            User Management
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Manage organization members and their access levels.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* Search Bar */}
          <div className="relative group w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#1E3A8A] transition-colors" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
            />
          </div>

          {/* Add New User Button */}
          <button
            onClick={() => {
              setSelectedUser(null);
              setIsModalOpen(true);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#1E3A8A] text-white rounded-2xl font-bold hover:bg-[#1e40af] transition-all shadow-lg shadow-blue-900/20 active:scale-95"
          >
            <UserPlus size={18} />
            <span>Add New User</span>
          </button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="max-w-7xl mx-auto bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            <p className="text-slate-400 font-semibold animate-pulse">
              Fetching user directory...
            </p>
          </div>
        ) : filteredUsers.length > 0 ? (
          <DataTable
            columns={columns}
            data={filteredUsers}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-slate-50 p-6 rounded-full mb-4">
              <AlertCircle className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No users found</h3>
            <p className="text-slate-400 max-w-xs mx-auto">
              Try adjusting your search term or add a new user to the system.
            </p>
          </div>
        )}
      </div>

      {/* User Form Modal */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
        }}
        selectedUser={selectedUser}
        onSave={handleSave}
      />

      {/* Refined Delete Confirmation */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[40px] shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-10 text-center">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 className="w-8 h-8 text-rose-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">
                Remove User?
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                This will permanently remove the user from the organization
                records. This action cannot be reversed.
              </p>
            </div>
            <div className="flex border-t border-slate-100 bg-slate-50/50 p-6 gap-4">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 px-4 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
              >
                Go Back
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-4 bg-rose-500 rounded-2xl font-bold text-white hover:bg-rose-600 shadow-lg shadow-rose-200 transition-all active:scale-95"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
