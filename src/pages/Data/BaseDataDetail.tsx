import React, { useMemo, useState, useEffect } from 'react';
import { ChevronDown, PlusCircle, Search, Eye, Pencil, Trash2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import BaseDataModal from './BaseDataModal';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import { getBaseDataConfig } from './baseDataConfig';
import { BASE_DATA_MOCK, type BaseDataRecord } from './baseDataMock';

export default function BaseDataDetail({ baseDataKey }: { baseDataKey: string }) {
  const config = getBaseDataConfig(baseDataKey);

  const [records, setRecords] = useState<BaseDataRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<BaseDataRecord | null>(null);
  const [activeModal, setActiveModal] = useState<null | 'view' | 'edit' | 'delete'>(null);

  const itemsPerPage = 5;

  useEffect(() => {
    const nextConfig = getBaseDataConfig(baseDataKey);
    if (!nextConfig) return;
    setRecords(BASE_DATA_MOCK[nextConfig.key]);
    setSearchTerm('');
    setNameFilter('');
    setCurrentPage(1);
  }, [baseDataKey]);

  const uniqueTitles = useMemo(() => {
    return Array.from(new Set(records.map((r) => r.title))).sort();
  }, [records]);

  const filtered = useMemo(() => {
    const s = searchTerm.trim().toLowerCase();
    return records.filter((r) => {
      const matchesSearch =
        s === '' ||
        r.title.toLowerCase().includes(s) ||
        r.description.toLowerCase().includes(s) ||
        (r.contactPerson || '').toLowerCase().includes(s) ||
        (r.email || '').toLowerCase().includes(s);

      const matchesName = nameFilter === '' || r.title === nameFilter;
      return matchesSearch && matchesName;
    });
  }, [records, searchTerm, nameFilter]);

  useEffect(() => setCurrentPage(1), [searchTerm, nameFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentTableData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage]);

  const columns = useMemo(() => {
    if (!config) return [];

    const baseColumns = [
      {
        header: 'Department Name',
        render: (r: BaseDataRecord) => <span className="font-semibold text-slate-700">{r.title}</span>,
      },
      {
        header: 'Contact Person',
        render: (r: BaseDataRecord) => <span className="text-slate-600">{r.contactPerson || '-'}</span>,
      },
      {
        header: 'Email',
        render: (r: BaseDataRecord) => <span className="text-[var(--color-primary)]">{r.email || '-'}</span>,
      },
      {
        header: 'Phone',
        render: (r: BaseDataRecord) => <span className="text-slate-600">{r.phone || '-'}</span>,
      },
      {
        header: 'Status',
        render: (r: BaseDataRecord) => (
          <span
            className={`inline-flex items-center justify-center px-4 py-1 rounded-full text-xs font-bold ${
              r.status === 'Active' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            {r.status}
          </span>
        ),
      },
      {
        header: 'Action',
        render: (r: BaseDataRecord) => (
          <div className="flex gap-4 items-center justify-center">
            <Eye
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('view');
              }}
              className="w-5 h-5 text-[var(--color-primary)] cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.1}
            />
            <Pencil
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('edit');
              }}
              className="w-4 h-4 text-[var(--color-primary)] cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.3}
            />
            <Trash2
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('delete');
              }}
              className="w-5 h-5 text-red-500 cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.15}
            />
          </div>
        ),
      },
    ];

    if (config.key === 'departments') return baseColumns;

    return [
      {
        header: 'Title',
        render: (r: BaseDataRecord) => <span className="font-semibold text-slate-700">{r.title}</span>,
      },
      {
        header: 'Description',
        render: (r: BaseDataRecord) => <span className="text-slate-500 text-sm">{r.description}</span>,
      },
      {
        header: 'Status',
        render: (r: BaseDataRecord) => (
          <span
            className={`inline-flex items-center justify-center px-4 py-1 rounded-full text-xs font-bold ${
              r.status === 'Active' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            {r.status}
          </span>
        ),
      },
      {
        header: 'Action',
        render: (r: BaseDataRecord) => (
          <div className="flex gap-4 items-center justify-center">
            <Eye
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('view');
              }}
              className="w-5 h-5 text-[var(--color-primary)] cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.1}
            />
            <Pencil
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('edit');
              }}
              className="w-4 h-4 text-[var(--color-primary)] cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.3}
            />
            <Trash2
              onClick={() => {
                setSelectedRecord(r);
                setActiveModal('delete');
              }}
              className="w-5 h-5 text-red-500 cursor-pointer hover:opacity-80"
              fill="currentColor"
              fillOpacity={0.15}
            />
          </div>
        ),
      },
    ];
  }, [config]);

  if (!config) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
        <div className="text-slate-500 font-semibold">Unknown base data.</div>
        <div className="mt-4 text-sm text-slate-400">Please return to Base Data list.</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-xl font-bold font-title text-[var(--color-primary)]">{config.name}</h1>
              <p className="text-xs text-[var(--color-primary)] opacity-50">This is the Base Data of the Admin</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder={config.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-slate-200 rounded-lg text-sm w-72 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="relative">
                <select
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  className="appearance-none pl-3 pr-10 py-2 border border-slate-200 rounded-lg text-sm text-slate-500 bg-white outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer min-w-44"
                >
                  <option value="">{config.filterLabel}</option>
                  {uniqueTitles.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>

              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-95 transition-all shadow-md"
              >
                <PlusCircle className="w-4 h-4" /> {config.addButtonLabel}
              </button>
            </div>
          </div>
        </div>

        <div>
          <DataTable
            columns={columns as any}
            data={currentTableData}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <BaseDataModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title={config.modalTitle}
        primaryLabel={config.modalPrimaryLabel}
        onSubmit={({ title, description }) => {
          const newRecord: BaseDataRecord = {
            id: Date.now(),
            title: title || 'Untitled',
            description,
            status: 'Active',
          };
          setRecords((prev) => [newRecord, ...prev]);
          setIsCreateModalOpen(false);
        }}
      />

      <BaseDataModal
        isOpen={activeModal === 'view'}
        onClose={() => {
          setActiveModal(null);
          setSelectedRecord(null);
        }}
        title={`${config.name} Details`}
        primaryLabel="Close"
        mode="view"
        onSubmit={() => {}}
        initialValue={{ title: selectedRecord?.title, description: selectedRecord?.description }}
      />

      <BaseDataModal
        isOpen={activeModal === 'edit'}
        onClose={() => {
          setActiveModal(null);
          setSelectedRecord(null);
        }}
        title={`Edit ${config.name}`}
        primaryLabel="Save Changes"
        mode="edit"
        onSubmit={({ title, description }) => {
          if (!selectedRecord) return;
          setRecords((prev) =>
            prev.map((r) => (r.id === selectedRecord.id ? { ...r, title: title || r.title, description } : r)),
          );
          setActiveModal(null);
          setSelectedRecord(null);
        }}
        initialValue={{ title: selectedRecord?.title, description: selectedRecord?.description }}
      />

      <ConfirmDeleteModal
        isOpen={activeModal === 'delete'}
        title="Delete"
        message={`Are you sure you want to delete "${selectedRecord?.title || 'this item'}"?`}
        onCancel={() => {
          setActiveModal(null);
          setSelectedRecord(null);
        }}
        onConfirm={() => {
          if (!selectedRecord) return;
          setRecords((prev) => prev.filter((r) => r.id !== selectedRecord.id));
          setActiveModal(null);
          setSelectedRecord(null);
        }}
      />
    </div>
  );
}

