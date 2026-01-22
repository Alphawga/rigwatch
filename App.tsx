
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LoginPage from './components/LoginPage';
import EquipmentManagement from './components/EquipmentManagement';
import EquipmentDetail from './components/EquipmentDetail';
import MaintenanceScheduling from './components/MaintenanceScheduling';
import MaintenanceLogging from './components/MaintenanceLogging';
import ComplianceReporting from './components/ComplianceReporting';
import Settings from './components/Settings';
import { COLORS, EQUIPMENT_DATA, RECENT_ACTIVITY, Equipment } from './constants';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  Cell, RadialBarChart, RadialBar, PolarAngleAxis 
} from 'recharts';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setSelectedEquipmentId(null);
    setIsSidebarOpen(false);
  };

  const handleSelectEquipment = (id: string) => {
    setSelectedEquipmentId(id);
    setCurrentView('equipment-detail');
  };

  const selectedEquipment = EQUIPMENT_DATA.find(e => e.id === selectedEquipmentId);

  const renderContent = () => {
    switch (currentView) {
      case 'equipment':
        return <EquipmentManagement onSelect={handleSelectEquipment} />;
      case 'equipment-detail':
        return selectedEquipment ? (
          <EquipmentDetail 
            equipment={selectedEquipment} 
            onBack={() => setCurrentView('equipment')} 
          />
        ) : null;
      case 'scheduling':
        return <MaintenanceScheduling />;
      case 'logging':
        return <MaintenanceLogging />;
      case 'compliance':
        return <ComplianceReporting />;
      case 'settings':
        return <Settings />;
      default:
        // Dashboard
        const filteredEquipment = EQUIPMENT_DATA.filter(item => 
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.id.toLowerCase().includes(searchTerm.toLowerCase())
        );

        return (
          <div className="space-y-6 lg:space-y-8">
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-black text-black tracking-tight">Fleet Dashboard</h1>
                    <p className="text-sm text-slate-900 mt-1 font-bold">Monitoring asset integrity across Nigerian O&G operations.</p>
                </div>
                <button 
                  onClick={() => handleNavigate('equipment')}
                  className="flex items-center justify-center gap-2 bg-[#155E3E] text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-lg shadow-green-900/20 active:scale-95 w-full md:w-auto"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    Quick Add Asset
                </button>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <span className="text-xs font-black text-black uppercase tracking-widest">Total Equipment</span>
                    <span className="text-3xl lg:text-4xl font-black text-black mt-2">142</span>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <span className="text-xs font-black text-black uppercase tracking-widest">Due This Week</span>
                    <span className="text-3xl lg:text-4xl font-black text-green-700 mt-2">47</span>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-l-4 border-l-red-600">
                    <span className="text-xs font-black text-red-700 uppercase tracking-widest">Critical Alerts</span>
                    <span className="text-3xl lg:text-4xl font-black text-red-700 mt-2">08</span>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <span className="text-xs font-black text-black uppercase tracking-widest">Completed</span>
                    <span className="text-3xl lg:text-4xl font-black text-green-900 mt-2">23</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                <div className="col-span-1 lg:col-span-8 space-y-6">
                    <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-slate-200 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                            <h3 className="text-xl font-black text-black">Equipment Status</h3>
                            <div className="relative w-full md:w-64 group">
                                <input 
                                    type="text" 
                                    placeholder="Search inventory..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 py-2.5 pl-10 pr-4 rounded-xl text-xs font-black text-black focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white transition-all"
                                />
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                            </div>
                        </div>
                        
                        <div className="overflow-x-auto -mx-6 lg:mx-0">
                            <div className="min-w-[800px] px-6 lg:px-0">
                              <table className="w-full text-left border-collapse">
                                  <thead>
                                      <tr className="border-b border-slate-200">
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">ID</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Equipment Name</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Type</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Location</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Status</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Last Maint.</th>
                                          <th className="pb-4 text-[11px] font-black text-black uppercase tracking-widest">Next Due</th>
                                      </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200">
                                      {filteredEquipment.map((item) => (
                                          <tr key={item.id} className="group hover:bg-slate-50 transition-all cursor-pointer" onClick={() => handleSelectEquipment(item.id)}>
                                              <td className="py-4 text-xs font-black text-black/60">{item.id}</td>
                                              <td className="py-4 text-sm font-bold text-black group-hover:text-green-700 transition-colors">{item.name}</td>
                                              <td className="py-4 text-xs font-black text-slate-700">{item.type}</td>
                                              <td className="py-4 text-xs font-black text-black">{item.location}</td>
                                              <td className="py-4">
                                                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                                                      item.status === 'Healthy' ? 'bg-green-50 text-green-700 border-green-200' :
                                                      item.status === 'Warning' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                                      'bg-red-50 text-red-700 border-red-200'
                                                  }`}>
                                                      {item.status}
                                                  </span>
                                              </td>
                                              <td className="py-4 text-xs font-black text-slate-700">{item.last}</td>
                                              <td className="py-4 text-xs font-black text-black">{item.next}</td>
                                          </tr>
                                      ))}
                                  </tbody>
                              </table>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-black text-black mb-6">Overdue Maintenance</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 bg-red-50 rounded-2xl border border-red-200 group cursor-pointer hover:bg-red-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-red-700 text-white flex items-center justify-center font-black">!</div>
                                    <div>
                                        <p className="text-sm font-black text-red-900 leading-none mb-1">RW-GEN-004 Overdue</p>
                                        <p className="text-[10px] text-red-800 font-black uppercase tracking-widest">12 DAYS DELAYED</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl border border-orange-200 group cursor-pointer hover:bg-orange-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-orange-700 text-white flex items-center justify-center font-black">!</div>
                                    <div>
                                        <p className="text-sm font-black text-orange-900 leading-none mb-1">RW-BOP-001 Overdue</p>
                                        <p className="text-[10px] text-orange-800 font-black uppercase tracking-widest">3 DAYS DELAYED</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-black text-black mb-6">Recent Activity</h3>
                            <div className="space-y-5">
                                {RECENT_ACTIVITY.map((activity) => (
                                    <div key={activity.id} className="flex items-start gap-4">
                                        <div className={`w-2.5 h-2.5 rounded-full mt-1 ${
                                            activity.type === 'Success' ? 'bg-green-600' :
                                            activity.type === 'Error' ? 'bg-red-600' : 'bg-blue-600'
                                        }`}></div>
                                        <div>
                                            <p className="text-sm font-black text-black">{activity.action}</p>
                                            <p className="text-[11px] text-black font-bold opacity-70">{activity.asset} • {activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-slate-200 shadow-sm flex flex-col items-center">
                        <h3 className="w-full text-lg font-black text-black mb-2">Fleet Health Score</h3>
                        <div className="relative w-full h-48 flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadialBarChart 
                                    cx="50%" 
                                    cy="70%" 
                                    innerRadius="80%" 
                                    outerRadius="120%" 
                                    barSize={15} 
                                    data={[{ value: 78, fill: '#155E3E' }]} 
                                    startAngle={180} 
                                    endAngle={0}
                                >
                                    <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                                    <RadialBar background={{ fill: '#E2E8F0', strokeDasharray: '3 3' }} dataKey="value" cornerRadius={10} />
                                </RadialBarChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
                                <span className="text-5xl lg:text-6xl font-black text-black tracking-tighter">78</span>
                                <div className="flex items-center gap-1 text-green-700 font-black text-xs">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"/></svg>
                                    2%
                                </div>
                            </div>
                        </div>
                        <p className="text-[10px] text-black font-black uppercase tracking-widest mt-2">Overall Operations Health</p>
                    </div>

                    <div className="bg-[#155E3E] rounded-[32px] p-6 lg:p-8 text-white shadow-xl shadow-green-900/10">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-black uppercase tracking-widest text-white/70">Calendar</h3>
                            <div className="text-xs font-black text-[#00FF00]">JAN 2026</div>
                        </div>
                        
                        <div className="grid grid-cols-7 gap-1 lg:gap-2 mb-6 text-white">
                            {['S','M','T','W','T','F','S'].map(d => (
                                <div key={d} className="text-[10px] font-black text-white/50 text-center uppercase">{d}</div>
                            ))}
                            {Array.from({length: 31}).map((_, i) => (
                                <div key={i} className={`h-8 lg:h-10 rounded-lg flex items-center justify-center text-[10px] lg:text-xs font-black transition-colors cursor-pointer relative ${
                                    i + 1 === 15 ? 'bg-red-600 text-white shadow-lg' : 
                                    i + 1 === 20 || i + 1 === 25 ? 'bg-[#00FF00] text-[#155E3E]' : 
                                    'hover:bg-white/20 text-white font-bold'
                                }`}>
                                    {i + 1}
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-10 rounded-full bg-[#00FF00]"></div>
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-wider leading-none">Warri Hub Inspection</p>
                                    <p className="text-[10px] text-white/80 font-bold">Tomorrow, 09:00 WAT</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-10 rounded-full bg-red-600"></div>
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-wider leading-none">Delta-1 BOP Flush</p>
                                    <p className="text-[10px] text-white/80 font-bold">Fri, 24 Jan, 14:00 WAT</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center">
                        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-700 mb-4 border border-green-100">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <p className="text-xs font-black text-black uppercase tracking-[0.2em] mb-1">Safety Advisory</p>
                        <p className="text-sm font-black text-black">Harmattan season logistics delay predicted for offshore hubs.</p>
                    </div>
                </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFB]">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:block transition-transform duration-300 ease-in-out`}>
        <Sidebar currentView={currentView} onNavigate={handleNavigate} />
      </div>
      
      <main className="flex-1 overflow-x-hidden pb-12 w-full">
        <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-black"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          <div className="flex items-center gap-2" onClick={() => handleNavigate('dashboard')}>
            <div className="w-8 h-8 rounded-lg bg-green-900 flex items-center justify-center text-white font-black text-xs">RW</div>
            <span className="font-bold text-black">RigWatch</span>
          </div>
          <img src="https://i.pravatar.cc/150?u=abidemi" className="w-8 h-8 rounded-full border border-slate-200" alt="Profile" />
        </header>

        <div className="px-6 lg:px-10 pt-6 lg:pt-10">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
