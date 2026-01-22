
import React from 'react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const menuItems = [
    { name: 'Dashboard & Analytics', id: 'dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { name: 'Equipment Management', id: 'equipment', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { name: 'Maintenance Scheduling', id: 'scheduling', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { name: 'Maintenance Logging', id: 'logging', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { name: 'Compliance Reporting', id: 'compliance', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { name: 'Settings', id: 'settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-8 flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('dashboard')}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-green-900/20">
            RW
        </div>
        <span className="text-xl font-bold text-black tracking-tight">RigWatch</span>
      </div>

      <nav className="flex-1 px-4 mt-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button 
                onClick={() => onNavigate(item.id)}
                className={`w-full group flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all relative text-left ${currentView === item.id ? 'bg-green-50 text-black font-black' : 'text-slate-700 font-bold hover:text-black hover:bg-slate-50'}`}
              >
                {currentView === item.id && (
                  <div className="absolute left-0 w-1.5 h-6 bg-green-700 rounded-r-full shadow-[2px_0_8px_rgba(21,94,62,0.4)]"></div>
                )}
                <svg 
                  className={`w-5 h-5 flex-shrink-0 ${currentView === item.id ? 'text-green-700' : 'text-slate-600 group-hover:text-black'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                <span className="text-[13px] leading-tight">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-8 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/150?u=abidemi" className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm" alt="User" />
          <div className="overflow-hidden">
            <p className="text-sm font-black text-black truncate">Engr. Abidemi</p>
            <p className="text-[10px] text-black font-black uppercase tracking-widest opacity-60">Site Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
