
import React, { useState, useMemo } from 'react';
import { USER_DATA, User, UserRole, ROLE_PERMISSIONS } from '../constants';

const Settings: React.FC = () => {
  const [users, setUsers] = useState<User[]>(USER_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (u: User) => {
    setEditingUser(u);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());

    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...data } : u));
    } else {
      const newUser: User = {
        ...data,
        id: `USR-${Math.floor(Math.random() * 900) + 100}`,
        status: 'Active',
        lastLogin: 'Never',
        avatar: `https://i.pravatar.cc/150?u=${data.name}`
      };
      setUsers(prev => [newUser, ...prev]);
    }
    setIsModalOpen(false);
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'Admin': return 'bg-green-50 text-green-900 border-green-300';
      case 'Site Lead': return 'bg-blue-50 text-blue-900 border-blue-300';
      case 'Maintenance Engineer': return 'bg-orange-50 text-orange-900 border-orange-300';
      case 'Compliance Officer': return 'bg-purple-50 text-purple-900 border-purple-300';
      default: return 'bg-slate-50 text-black border-slate-300';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-black leading-none mb-2">Access Control & Users</h2>
          <p className="text-sm text-black font-black opacity-60 uppercase tracking-widest text-[10px]">Administrative Hub</p>
        </div>
        <button onClick={handleOpenAddModal} className="bg-[#155E3E] text-white px-8 py-4 rounded-2xl text-sm font-black hover:bg-green-800 transition-all shadow-xl shadow-green-900/10 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
          Invite User
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/20">
               <h3 className="text-lg font-black text-black">Active Directory</h3>
               <div className="relative w-full md:w-64">
                  <input type="text" placeholder="Search directory..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-white border border-slate-300 py-2.5 pl-10 pr-4 rounded-xl text-xs font-black text-black focus:ring-4 focus:ring-green-700/5 transition-all shadow-sm" />
                  <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
               </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50/50">
                   <tr>
                      <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200">Personnel</th>
                      <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200">System Role</th>
                      <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200 text-center">Last Login</th>
                      <th className="px-8 py-4 text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200 text-right">Settings</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                   {filteredUsers.map(user => (
                     <tr key={user.id} className="group hover:bg-slate-50 transition-all">
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-4">
                              <img src={user.avatar} className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm" />
                              <div className="flex flex-col">
                                 <span className="text-sm font-black text-black">{user.name}</span>
                                 <span className="text-[10px] text-black font-black uppercase opacity-60">{user.email}</span>
                              </div>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider border ${getRoleColor(user.role)}`}>
                              {user.role}
                           </span>
                        </td>
                        <td className="px-8 py-6 text-center text-xs font-black text-black opacity-70 italic">{user.lastLogin}</td>
                        <td className="px-8 py-6 text-right">
                           <button onClick={() => handleOpenEditModal(user)} className="p-2 text-black hover:bg-slate-100 rounded-xl transition-all border border-slate-200 shadow-sm">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                           </button>
                        </td>
                     </tr>
                   ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="bg-[#155E3E] rounded-[32px] p-8 text-white shadow-xl shadow-green-900/10">
              <h3 className="text-[10px] font-black text-white/70 mb-6 tracking-[0.2em] uppercase">Permissions Matrix</h3>
              <div className="space-y-6">
                 {Object.entries(ROLE_PERMISSIONS).map(([role, perms]) => (
                   <div key={role} className="border-b border-white/20 pb-4 last:border-0 last:pb-0">
                      <p className="text-xs font-black mb-2 flex items-center gap-2 uppercase tracking-widest text-[#00FF00]">{role}</p>
                      <div className="flex flex-wrap gap-1.5">
                         {perms.map(p => ( <span key={p} className="text-[9px] font-black px-2 py-0.5 bg-white/10 rounded-md border border-white/10 uppercase">{p}</span> ))}
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
