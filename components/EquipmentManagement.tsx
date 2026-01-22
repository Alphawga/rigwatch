
import React, { useState, useMemo } from 'react';
import { EQUIPMENT_DATA, Equipment } from '../constants';

interface EquipmentManagementProps {
  onSelect: (id: string) => void;
}

const EquipmentManagement: React.FC<EquipmentManagementProps> = ({ onSelect }) => {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(EQUIPMENT_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = useMemo(() => {
    return equipmentList.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [equipmentList, searchTerm]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const openAddModal = () => {
    setEditingEquipment(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (equipment: Equipment) => {
    setEditingEquipment(equipment);
    setIsFormModalOpen(true);
    setActiveDropdown(null);
  };

  const openDeleteModal = (id: string) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
    setActiveDropdown(null);
  };

  const handleDelete = () => {
    if (deletingId) {
      setEquipmentList(prev => prev.filter(item => item.id !== deletingId));
      setIsDeleteModalOpen(false);
      setDeletingId(null);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());

    if (editingEquipment) {
      setEquipmentList(prev => prev.map(item => 
        item.id === editingEquipment.id ? { ...item, ...data } : item
      ));
    } else {
      const newId = `RW-NEW-${Math.floor(Math.random() * 1000)}`;
      const newItem: Equipment = {
        ...data,
        id: newId,
        last: 'Today',
        next: 'Scheduled',
        description: 'New equipment added to inventory.'
      };
      setEquipmentList(prev => [newItem, ...prev]);
    }
    setIsFormModalOpen(false);
  };

  const getCriticalityBadge = (level: string) => {
    switch (level) {
      case 'P1': return 'bg-red-50 text-red-700 border-red-200';
      case 'P2': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'P3': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-slate-50 text-black border-slate-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Healthy': return 'bg-green-50 text-green-700 border-green-200';
      case 'Warning': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Critical': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-black border-slate-200';
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-black">Fleet Inventory</h2>
          <p className="text-sm text-black font-bold opacity-60">Manage and monitor all high-value field assets.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchTerm}
              onChange={handleSearch}
              className="w-full bg-white border border-slate-300 py-3 pl-10 pr-4 rounded-xl text-xs font-black text-black focus:outline-none focus:ring-4 focus:ring-green-700/5 transition-all shadow-sm"
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </div>
          <button 
            onClick={openAddModal}
            className="bg-[#155E3E] text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-lg shadow-green-900/20 whitespace-nowrap"
          >
            Add Equipment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] overflow-hidden border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">Name</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">Rig Assignment</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">Crit.</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-[11px] font-black text-black uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {paginatedData.map((item) => (
                <tr key={item.id} className="group hover:bg-slate-50 transition-all cursor-pointer" onClick={() => onSelect(item.id)}>
                  <td className="px-6 py-5 text-xs font-black text-black/40">{item.id}</td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-black group-hover:text-green-700 transition-colors">{item.name}</span>
                      <span className="text-[10px] text-black font-black uppercase tracking-widest opacity-60">{item.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-xs font-black text-black">{item.rigAssignment}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-black border uppercase tracking-wider ${getCriticalityBadge(item.criticality)}`}>
                      {item.criticality}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-xs font-black text-black/70">{item.location}</td>
                  <td className="px-6 py-5 text-center">
                    <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}
                        className="p-2 text-black hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-slate-50/30 flex items-center justify-between border-t border-slate-200">
          <div className="text-[10px] font-black text-black uppercase tracking-widest">
            Showing {paginatedData.length} of {filtered.length} entries
          </div>
          <div className="flex items-center gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 rounded-xl bg-white border border-slate-200 text-black disabled:opacity-30 hover:bg-slate-50 transition-all shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-xs font-black transition-all ${currentPage === i + 1 ? 'bg-[#155E3E] text-white shadow-lg shadow-green-900/10' : 'text-black hover:bg-slate-100'}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 rounded-xl bg-white border border-slate-200 text-black disabled:opacity-30 hover:bg-slate-50 transition-all shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>

      {isFormModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xl font-black text-black">{editingEquipment ? 'Edit Asset Profile' : 'Register New Asset'}</h3>
              <button onClick={() => setIsFormModalOpen(false)} className="text-black hover:text-red-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Equipment Name</label>
                  <input name="name" defaultValue={editingEquipment?.name} required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white" />
                </div>
                <div>
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Type</label>
                  <input name="type" defaultValue={editingEquipment?.type} required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black" />
                </div>
                <div>
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Location</label>
                  <input name="location" defaultValue={editingEquipment?.location} required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black" />
                </div>
                <div className="col-span-2">
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Rig Assignment</label>
                  <input name="rigAssignment" defaultValue={editingEquipment?.rigAssignment} required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black" />
                </div>
                <div>
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Criticality</label>
                  <select name="criticality" defaultValue={editingEquipment?.criticality || 'P2'} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black">
                    <option value="P1">P1 - Mission Critical</option>
                    <option value="P2">P2 - Standard Oper.</option>
                    <option value="P3">P3 - Utility</option>
                  </select>
                </div>
                <div>
                  <label className="block text-black text-[10px] font-black uppercase tracking-widest mb-2">Operational Status</label>
                  <select name="status" defaultValue={editingEquipment?.status || 'Healthy'} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-black text-black">
                    <option value="Healthy">Healthy / Active</option>
                    <option value="Warning">Warning / Alert</option>
                    <option value="Critical">Critical / Down</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsFormModalOpen(false)} className="flex-1 bg-slate-100 text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="submit" className="flex-1 bg-[#155E3E] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all">Confirm Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EquipmentManagement;
