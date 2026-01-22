
import React, { useState, useMemo } from 'react';
import { SCHEDULE_DATA, EQUIPMENT_DATA, TECHNICIANS, MaintenanceSchedule, Equipment } from '../constants';

const MaintenanceScheduling: React.FC = () => {
  const [schedules, setSchedules] = useState<MaintenanceSchedule[]>(SCHEDULE_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<MaintenanceSchedule | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return schedules.filter(s => 
      s.taskTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.equipmentName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [schedules, searchTerm]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const openAddModal = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const openEditModal = (s: MaintenanceSchedule) => {
    setEditingSchedule(s);
    setIsModalOpen(true);
    setActiveDropdown(null);
  };

  const openDeleteModal = (id: string) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
    setActiveDropdown(null);
  };

  const handleDelete = () => {
    setSchedules(prev => prev.filter(s => s.id !== deletingId));
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());
    
    // Find equipment name from ID
    const equipment = EQUIPMENT_DATA.find(eq => eq.id === data.equipmentId);
    
    if (editingSchedule) {
      setSchedules(prev => prev.map(s => 
        s.id === editingSchedule.id ? { ...s, ...data, equipmentName: equipment?.name || s.equipmentName } : s
      ));
    } else {
      const newSchedule: MaintenanceSchedule = {
        ...data,
        id: `SCH-${Math.floor(Math.random() * 900) + 100}`,
        equipmentName: equipment?.name || 'Unknown Asset',
        status: 'Active',
      };
      setSchedules(prev => [newSchedule, ...prev]);
    }
    setIsModalOpen(false);
  };

  const getPriorityBadge = (p: string) => {
    switch (p) {
      case 'P1': return 'bg-red-50 text-red-600 border-red-100';
      case 'P2': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'P3': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getStatusBadge = (s: string) => {
    switch (s) {
      case 'Active': return 'bg-green-50 text-green-600 border-green-100';
      case 'Overdue': return 'bg-red-50 text-red-600 border-red-100';
      case 'Paused': return 'bg-slate-100 text-slate-500 border-slate-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Maintenance Scheduling</h2>
          <p className="text-sm text-slate-500 font-medium">Define recurring service cycles and assign engineers.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-[#155E3E] text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-lg shadow-green-900/20"
        >
          Create New Schedule
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm">
        <div className="p-6 border-b border-slate-50">
          <div className="relative w-full max-w-md">
            <input 
              type="text" 
              placeholder="Search schedules or equipment..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-100 py-3 pl-10 pr-4 rounded-xl text-xs font-medium focus:outline-none focus:ring-4 focus:ring-green-700/5 transition-all"
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Task</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Asset</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Frequency</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Next Due</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Assignee</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginatedData.map((s) => (
                <tr key={s.id} className="group hover:bg-slate-50 transition-all">
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">{s.taskTitle}</span>
                      <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border inline-block w-fit mt-1 ${getPriorityBadge(s.priority)}`}>{s.priority}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700">{s.equipmentName}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{s.equipmentId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">{s.frequency}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs font-black text-slate-900">{s.nextDate}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-black text-green-700">
                         {s.assignedTechnician.split(' ').pop()?.charAt(0)}
                       </div>
                       <span className="text-xs font-bold text-slate-700">{s.assignedTechnician}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${getStatusBadge(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="relative inline-block text-left">
                      <button 
                        onClick={() => setActiveDropdown(activeDropdown === s.id ? null : s.id)}
                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                      </button>
                      
                      {activeDropdown === s.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl z-20 py-2">
                          <button 
                            onClick={() => openEditModal(s)}
                            className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                            Edit Schedule
                          </button>
                          <button className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                             <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                             Pause Cycle
                          </button>
                          <hr className="my-2 border-slate-50" />
                          <button 
                            onClick={() => openDeleteModal(s.id)}
                            className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            Delete Task
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50/30 flex items-center justify-between border-t border-slate-50">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Page {currentPage} of {totalPages || 1}</div>
           <div className="flex gap-2">
             <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 disabled:opacity-50">Prev</button>
             <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 disabled:opacity-50">Next</button>
           </div>
        </div>
      </div>

      {/* --- Add/Edit Modal --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
             <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-xl font-black text-slate-900">{editingSchedule ? 'Edit Schedule' : 'Schedule New Maintenance'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
             </div>
             <form onSubmit={handleSubmit} className="p-8 space-y-6">
               <div className="grid grid-cols-2 gap-6">
                 <div className="col-span-2">
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Task Title</label>
                   <input name="taskTitle" defaultValue={editingSchedule?.taskTitle} required placeholder="e.g. Engine Oil Flush" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white" />
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Target Asset</label>
                   <select name="equipmentId" defaultValue={editingSchedule?.equipmentId} required className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5">
                     {EQUIPMENT_DATA.map(eq => (
                       <option key={eq.id} value={eq.id}>{eq.name} ({eq.id})</option>
                     ))}
                   </select>
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Maintenance Type</label>
                   <select name="type" defaultValue={editingSchedule?.type || 'Preventive'} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5">
                     <option value="Inspection">Inspection</option>
                     <option value="Preventive">Preventive</option>
                     <option value="Corrective">Corrective</option>
                     <option value="Emergency">Emergency</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Frequency</label>
                   <select name="frequency" defaultValue={editingSchedule?.frequency || 'Monthly'} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5">
                     <option value="Daily">Daily</option>
                     <option value="Weekly">Weekly</option>
                     <option value="Monthly">Monthly</option>
                     <option value="Quarterly">Quarterly</option>
                     <option value="Annually">Annually</option>
                     <option value="Custom">Custom Interval</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Next Scheduled Date</label>
                   <input type="date" name="nextDate" defaultValue={editingSchedule?.nextDate} required className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white" />
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Assign Technician</label>
                   <select name="assignedTechnician" defaultValue={editingSchedule?.assignedTechnician || TECHNICIANS[0]} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5">
                     {TECHNICIANS.map(t => (
                       <option key={t} value={t}>{t}</option>
                     ))}
                   </select>
                 </div>
                 <div>
                   <label className="block text-slate-700 text-[10px] font-black uppercase tracking-widest mb-2">Priority Level</label>
                   <select name="priority" defaultValue={editingSchedule?.priority || 'P2'} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-green-700/5">
                     <option value="P1">P1 - Critical Path</option>
                     <option value="P2">P2 - Standard</option>
                     <option value="P3">P3 - Routine</option>
                   </select>
                 </div>
               </div>
               <div className="flex gap-4 pt-4 border-t border-slate-50">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 bg-[#155E3E] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all">Confirm Schedule</button>
               </div>
             </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
           <div className="bg-white rounded-[40px] w-full max-w-sm p-8 text-center animate-in zoom-in-95 duration-200">
             <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
             </div>
             <h4 className="text-xl font-black text-slate-900 mb-2">Cancel Schedule?</h4>
             <p className="text-slate-500 text-sm mb-8">This will stop all future recurring tasks for this maintenance cycle.</p>
             <div className="space-y-3">
               <button onClick={handleDelete} className="w-full bg-red-600 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest">Yes, Delete</button>
               <button onClick={() => setIsDeleteModalOpen(false)} className="w-full bg-slate-100 text-slate-600 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest">Keep Cycle</button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default MaintenanceScheduling;
