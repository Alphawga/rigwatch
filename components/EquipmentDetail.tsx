
import React from 'react';
import { Equipment } from '../constants';

interface EquipmentDetailProps {
  equipment: Equipment;
  onBack: () => void;
}

const EquipmentDetail: React.FC<EquipmentDetailProps> = ({ equipment, onBack }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-black hover:text-green-900 transition-all shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div>
          <h2 className="text-2xl font-black text-black leading-none mb-1">{equipment.name}</h2>
          <p className="text-xs font-black text-black uppercase tracking-[0.2em] opacity-80">{equipment.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-black text-black mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-green-700 rounded-full"></span>
              Technical Specifications
            </h3>
            <div className="grid grid-cols-2 gap-y-8 gap-x-12">
              <div>
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-1">Equipment Type</p>
                <p className="text-sm font-black text-black">{equipment.type}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-1">Rig Assignment</p>
                <p className="text-sm font-black text-black">{equipment.rigAssignment}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-1">Criticality</p>
                <span className={`inline-block px-3 py-1 mt-1 rounded-lg text-[10px] font-black border uppercase tracking-wider ${
                  equipment.criticality === 'P1' ? 'bg-red-50 text-red-700 border-red-200' :
                  equipment.criticality === 'P2' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                }`}>
                  {equipment.criticality} Level
                </span>
              </div>
              <div>
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-1">Status</p>
                <span className={`inline-block px-3 py-1 mt-1 rounded-lg text-[10px] font-black border uppercase tracking-wider ${
                   equipment.status === 'Healthy' ? 'bg-green-50 text-green-700 border-green-200' :
                   equipment.status === 'Warning' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-red-50 text-red-700 border-red-200'
                }`}>
                  {equipment.status}
                </span>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-1">Asset Location</p>
                <p className="text-sm font-black text-black">{equipment.location}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-2">Detailed Description</p>
                <p className="text-sm text-black font-bold leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  {equipment.description || "No extended description available for this asset. Detailed logs can be found in the Maintenance History section."}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-black text-black mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-green-700 rounded-full"></span>
              Maintenance History
            </h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div>
                    <p className="text-sm font-black text-black">Preventative Maintenance #442</p>
                    <p className="text-[10px] text-black font-black uppercase opacity-60">Completed on {equipment.last} by Engr. Okoro</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black rounded-lg uppercase tracking-wider border border-green-200">Pass</span>
               </div>
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200 opacity-80">
                  <div>
                    <p className="text-sm font-black text-black">Calibration Check</p>
                    <p className="text-[10px] text-black font-black uppercase opacity-60">Scheduled for {equipment.next}</p>
                  </div>
                  <span className="px-3 py-1 bg-slate-200 text-black text-[10px] font-black rounded-lg uppercase tracking-wider border border-slate-300">Pending</span>
               </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <p className="text-xs font-black text-black uppercase tracking-[0.2em] mb-6">Asset Digital Identity</p>
            <div className="w-48 h-48 bg-white p-4 border-4 border-green-900/10 rounded-[32px] mb-6 flex items-center justify-center relative group cursor-pointer hover:border-green-700 transition-all">
              <div className="w-full h-full bg-slate-50 rounded-2xl flex flex-col gap-1.5 p-2 overflow-hidden opacity-100">
                 {Array.from({length: 12}).map((_, i) => (
                   <div key={i} className="flex gap-1.5 h-3">
                     {Array.from({length: 12}).map((_, j) => (
                        <div key={j} className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-slate-900' : 'bg-transparent'}`}></div>
                     ))}
                   </div>
                 ))}
              </div>
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/80 transition-all flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                 <svg className="w-10 h-10 text-green-900 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                 <span className="text-[10px] font-black text-green-900 uppercase">Download QR</span>
              </div>
            </div>
            <p className="text-xs font-black text-black mb-8 leading-relaxed">
              Scan this QR code with the RigWatch mobile app for instant logging and status updates.
            </p>
            <div className="w-full grid grid-cols-2 gap-3">
               <button className="bg-slate-100 text-black py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 hover:bg-slate-200 transition-all">Print Tag</button>
               <button className="bg-[#155E3E] text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-green-900/10 hover:bg-green-800 transition-all">Sync IoT</button>
            </div>
          </div>

          <div className="bg-[#155E3E] rounded-[32px] p-8 text-white shadow-xl shadow-green-900/10">
            <h3 className="text-[10px] font-black text-white/60 mb-4 tracking-[0.2em] uppercase">Emergency Response</h3>
            <p className="text-xl font-black mb-6">Raise urgent safety alert for this asset?</p>
            <button className="w-full bg-red-600 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-900/20">
              Trigger Critical Alert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentDetail;
