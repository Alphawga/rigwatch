
import React, { useState, useMemo } from 'react';
import { 
  LOG_DATA, 
  EQUIPMENT_DATA, 
  TECHNICIANS, 
  SPARE_PARTS, 
  CHECKLIST_TEMPLATES, 
  MaintenanceLog, 
  MaintenanceType 
} from '../constants';

const MaintenanceLogging: React.FC = () => {
  const [logs, setLogs] = useState<MaintenanceLog[]>(LOG_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [selectedAsset, setSelectedAsset] = useState(EQUIPMENT_DATA[0].id);
  const [selectedType, setSelectedType] = useState<MaintenanceType>('Inspection');
  const [checklist, setChecklist] = useState<{ label: string; completed: boolean }[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [usedParts, setUsedParts] = useState<{ partName: string; quantity: number }[]>([]);

  const filteredLogs = useMemo(() => {
    return logs.filter(l => 
      l.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.technician.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [logs, searchTerm]);

  const handleOpenModal = () => {
    setSelectedAsset(EQUIPMENT_DATA[0].id);
    setSelectedType('Inspection');
    setChecklist(CHECKLIST_TEMPLATES['Inspection'].map(item => ({ label: item, completed: false })));
    setPhotos([]);
    setUsedParts([]);
    setIsModalOpen(true);
  };

  const handleTypeChange = (type: MaintenanceType) => {
    setSelectedType(type);
    setChecklist(CHECKLIST_TEMPLATES[type].map(item => ({ label: item, completed: false })));
  };

  const toggleChecklistItem = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index].completed = !newChecklist[index].completed;
    setChecklist(newChecklist);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && photos.length < 5) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const addPart = (partName: string) => {
    if (!partName) return;
    setUsedParts(prev => {
      const existing = prev.find(p => p.partName === partName);
      if (existing) {
        return prev.map(p => p.partName === partName ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { partName, quantity: 1 }];
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const asset = EQUIPMENT_DATA.find(eq => eq.id === selectedAsset);
    
    const newLog: MaintenanceLog = {
      id: `LOG-${Math.floor(Math.random() * 9000) + 1000}`,
      equipmentId: selectedAsset,
      equipmentName: asset?.name || 'Unknown',
      technician: formData.get('technician') as string,
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      notes: formData.get('notes') as string,
      photos: photos,
      partsUsed: usedParts,
      checklistItems: checklist,
      type: selectedType
    };

    setLogs(prev => [newLog, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-black">Service Logs</h2>
          <p className="text-sm text-black font-bold opacity-60">Audit trail of all equipment interventions and field repairs.</p>
        </div>
        <button 
          onClick={handleOpenModal}
          className="bg-[#155E3E] text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-lg shadow-green-900/20"
        >
          New Entry
        </button>
      </div>

      <div className="bg-white rounded-[32px] p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4 mb-8">
           <div className="relative flex-1 max-w-md">
             <input 
               type="text" 
               placeholder="Search logs by asset, tech, or ID..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full bg-slate-50 border border-slate-200 py-3 pl-10 pr-4 rounded-xl text-xs font-black text-black transition-all"
             />
             <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             </div>
           </div>
        </div>

        <div className="space-y-4">
          {filteredLogs.map(log => (
            <div key={log.id} className="group bg-slate-50 border border-slate-200 rounded-3xl p-6 hover:bg-white hover:border-green-200 hover:shadow-xl transition-all duration-300">
               <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-green-900 border border-slate-200 shadow-sm font-black">
                      {log.type.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-black">{log.equipmentName}</h4>
                      <p className="text-[10px] text-black font-black uppercase tracking-widest opacity-60">{log.id} • {log.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                       <p className="text-xs font-black text-black">{log.technician}</p>
                       <p className="text-[10px] text-black font-black uppercase opacity-60">{log.date} • {log.time}</p>
                    </div>
                    <div className="h-10 w-[1px] bg-slate-200 hidden md:block"></div>
                    <button className="text-xs font-black text-green-900 uppercase tracking-widest hover:underline">Full Details</button>
                  </div>
               </div>
               <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap gap-2">
                  <span className="text-[10px] font-black text-black uppercase mr-2 mt-1">Checklist:</span>
                  {log.checklistItems.map((item, i) => (
                    <span key={i} className={`px-2 py-1 rounded-lg text-[9px] font-black ${item.completed ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-slate-100 text-black border border-slate-300 opacity-50'}`}>
                      {item.label}
                    </span>
                  ))}
               </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[90vh] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-8 duration-300">
            <div className="p-8 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
               <div>
                  <h3 className="text-2xl font-black text-black">Maintenance Submission</h3>
                  <p className="text-[10px] text-black font-black uppercase tracking-[0.2em] mt-1 opacity-60">Mandatory Service Record Field Entry</p>
               </div>
               <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-black hover:text-red-700 transition-all">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 lg:p-12">
               <div className="grid grid-cols-12 gap-10">
                 <div className="col-span-12 lg:col-span-7 space-y-8">
                    <section>
                       <h5 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">1. Core Service Data</h5>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="col-span-2">
                             <label className="block text-xs font-black text-black uppercase mb-2 tracking-widest">Asset Reference</label>
                             <select value={selectedAsset} onChange={(e) => setSelectedAsset(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm font-black text-black focus:ring-4 focus:ring-green-700/5 transition-all">
                               {EQUIPMENT_DATA.map(eq => ( <option key={eq.id} value={eq.id}>{eq.name} ({eq.id})</option> ))}
                             </select>
                          </div>
                          <div>
                             <label className="block text-xs font-black text-black uppercase mb-2 tracking-widest">Technician</label>
                             <select name="technician" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm font-black text-black">
                               {TECHNICIANS.map(t => <option key={t} value={t}>{t}</option>)}
                             </select>
                          </div>
                          <div>
                             <label className="block text-xs font-black text-black uppercase mb-2 tracking-widest">Category</label>
                             <select value={selectedType} onChange={(e) => handleTypeChange(e.target.value as MaintenanceType)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm font-black text-black">
                               <option value="Inspection">Inspection</option>
                               <option value="Preventive">Preventive</option>
                               <option value="Corrective">Corrective</option>
                               <option value="Emergency">Emergency</option>
                             </select>
                          </div>
                          <div>
                             <label className="block text-xs font-black text-black uppercase mb-2 tracking-widest">Date</label>
                             <input type="date" name="date" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm font-black text-black" />
                          </div>
                          <div>
                             <label className="block text-xs font-black text-black uppercase mb-2 tracking-widest">Time</label>
                             <input type="time" name="time" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm font-black text-black" />
                          </div>
                       </div>
                    </section>

                    <section>
                       <h5 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">2. Verification Checklist</h5>
                       <div className="bg-slate-50 border border-slate-200 rounded-[24px] p-6 space-y-3">
                          {checklist.map((item, idx) => (
                            <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                               <div className="relative flex items-center">
                                  <input type="checkbox" className="peer sr-only" checked={item.completed} onChange={() => toggleChecklistItem(idx)}/>
                                  <div className="w-5 h-5 rounded-lg bg-white border-2 border-slate-300 peer-checked:bg-green-700 peer-checked:border-green-700 transition-all"></div>
                               </div>
                               <span className={`text-sm font-black ${item.completed ? 'text-black opacity-40 line-through' : 'text-black'}`}>{item.label}</span>
                            </label>
                          ))}
                       </div>
                    </section>
                 </div>

                 <div className="col-span-12 lg:col-span-5 space-y-8">
                    <section>
                       <h5 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">3. Attachments & Notes</h5>
                       <div className="space-y-4">
                          <textarea name="notes" placeholder="Detailed engineer observations..." rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 text-sm font-black text-black focus:bg-white transition-all placeholder:text-slate-400" />
                          <div className="flex flex-wrap gap-2">
                             {photos.length < 5 && (
                               <label className="w-16 h-16 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-black cursor-pointer hover:border-green-600 hover:text-green-600 transition-all">
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                               </label>
                             )}
                          </div>
                       </div>
                    </section>
                    <section>
                       <h5 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">4. Inventory Consumption</h5>
                       <select onChange={(e) => { addPart(e.target.value); e.target.value = ''; }} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-sm font-black text-black">
                          <option value="">+ Add Consumed Part</option>
                          {SPARE_PARTS.map(p => <option key={p} value={p}>{p}</option>)}
                       </select>
                    </section>
                 </div>
               </div>
               <div className="mt-12 pt-8 border-t border-slate-200 flex gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-100 text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200">Discard</button>
                  <button type="submit" className="flex-1 bg-[#155E3E] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-green-900/20">Submit Final Log</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaintenanceLogging;
