
import React, { useState, useMemo } from 'react';
import { COMPLIANCE_DATA, ComplianceReport, ComplianceType, EQUIPMENT_DATA } from '../constants';

const ComplianceReporting: React.FC = () => {
  const [reports, setReports] = useState<ComplianceReport[]>(COMPLIANCE_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [reportType, setReportType] = useState<ComplianceType>('DPR Compliance');
  const [isExporting, setIsExporting] = useState<string | null>(null);

  const filteredReports = useMemo(() => {
    return reports.filter(r => 
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [reports, searchTerm]);

  const handleGenerate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const type = formData.get('type') as ComplianceType;
    
    const newReport: ComplianceReport = {
      id: `REP-${type.substring(0,3).toUpperCase()}-2026-${Math.floor(Math.random() * 900) + 100}`,
      title: `${type} - ${formData.get('rig')}`,
      type: type,
      generatedDate: new Date().toISOString().split('T')[0],
      dateRange: `${formData.get('startDate')} - ${formData.get('endDate')}`,
      status: 'Pending',
      generatedBy: 'Engr. Abidemi',
      rig: formData.get('rig') as string
    };

    setReports(prev => [newReport, ...prev]);
    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Verified': return 'bg-green-50 text-green-700 border-green-300';
      case 'Pending': return 'bg-orange-50 text-orange-700 border-orange-300';
      case 'Flagged': return 'bg-red-50 text-red-700 border-red-300';
      default: return 'bg-slate-50 text-black border-slate-300';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-black leading-none mb-2">Compliance & Regulatory</h2>
          <p className="text-sm text-black font-black opacity-60">Standardized DPR, NCDMB and HSE reporting automation.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#155E3E] text-white px-8 py-4 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-xl shadow-green-900/10"
        >
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-between">
            <p className="text-[10px] font-black text-black uppercase tracking-widest mb-4">DPR Compliance Score</p>
            <div className="flex items-baseline gap-2">
               <span className="text-4xl font-black text-black">94%</span>
               <span className="text-xs font-black text-green-700 uppercase">+2.1%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden border border-slate-200">
               <div className="bg-green-600 h-full w-[94%]"></div>
            </div>
         </div>
         <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-between">
            <p className="text-[10px] font-black text-black uppercase tracking-widest mb-4">Local Content % (NCDMB)</p>
            <div className="flex items-baseline gap-2">
               <span className="text-4xl font-black text-black">68%</span>
               <span className="text-xs font-black text-orange-700 uppercase">Target: 70%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden border border-slate-200">
               <div className="bg-orange-500 h-full w-[68%]"></div>
            </div>
         </div>
         <div className="bg-[#155E3E] p-8 rounded-[32px] text-white shadow-xl shadow-green-900/10">
            <p className="text-[10px] font-black text-white/70 uppercase tracking-widest mb-4">Filing Deadline</p>
            <p className="text-2xl font-black mb-1">DPR Annual Audit</p>
            <p className="text-sm font-black text-[#00FF00] uppercase tracking-wider">12 Days Left</p>
         </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
         <div className="p-8 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/30">
            <h3 className="text-lg font-black text-black">Regulatory Archive</h3>
            <div className="relative w-full md:w-64">
               <input type="text" placeholder="Search filings..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-slate-300 py-2.5 pl-10 pr-4 rounded-xl text-xs font-black text-black focus:ring-4 focus:ring-green-700/5 transition-all" />
               <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead className="bg-slate-50/50">
                  <tr>
                     <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200">ID & Subject</th>
                     <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200">Authority</th>
                     <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200 text-center">Status</th>
                     <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-200">
                  {filteredReports.map(report => (
                     <tr key={report.id} className="group hover:bg-slate-50 transition-all">
                        <td className="px-8 py-6">
                           <div className="flex flex-col">
                              <span className="text-sm font-black text-black">{report.title}</span>
                              <span className="text-[10px] text-black font-black uppercase tracking-widest opacity-60">{report.id} • {report.dateRange}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className="text-xs font-black text-black bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 uppercase tracking-widest">
                              {report.type === 'DPR Compliance' ? 'NUPRC' : report.type === 'NCDMB Local Content' ? 'NCDMB' : 'Fed-HSE'}
                           </span>
                        </td>
                        <td className="px-8 py-6 text-center">
                           <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusBadge(report.status)}`}>
                              {report.status}
                           </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <button className="text-xs font-black text-black bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-100 shadow-sm uppercase tracking-widest transition-all">Export</button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {isModalOpen && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <div className="bg-white rounded-[48px] w-full max-w-xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
               <div className="p-10 border-b border-slate-200 flex items-center justify-between bg-slate-50/50 text-black">
                  <h3 className="text-2xl font-black">Generate Regulatory Doc</h3>
                  <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-black hover:text-red-600 transition-all">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>
               <form onSubmit={handleGenerate} className="p-10 space-y-8">
                  <div>
                    <label className="block text-[10px] font-black text-black uppercase tracking-[0.2em] mb-3">Regulatory Body</label>
                    <select name="type" value={reportType} onChange={(e) => setReportType(e.target.value as ComplianceType)} className="w-full bg-slate-50 border border-slate-300 rounded-2xl py-4 px-5 text-sm font-black text-black">
                       <option value="DPR Compliance">DPR / NUPRC Standard</option>
                       <option value="NCDMB Local Content">NCDMB Local Content Requirement</option>
                       <option value="HSE Inspection">HSE Safety Certification</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="date" name="startDate" required className="bg-slate-50 border border-slate-300 rounded-2xl py-4 px-5 text-sm font-black text-black" />
                    <input type="date" name="endDate" required className="bg-slate-50 border border-slate-300 rounded-2xl py-4 px-5 text-sm font-black text-black" />
                  </div>
                  <button type="submit" className="w-full bg-[#155E3E] text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all">Produce Document</button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
};

export default ComplianceReporting;
