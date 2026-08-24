import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  ShieldCheck, 
  UserCheck, 
  UserX, 
  KeyRound, 
  Mail, 
  Building2,
  Phone
} from 'lucide-react';
import { PlatformUser } from '../../types';

export const INITIAL_PLATFORM_USERS: PlatformUser[] = [
  {
    id: 'u-1',
    name: 'Naseer Ahmed',
    email: 'naseer@zaikajung.com',
    role: 'SUPER_ADMIN',
    phone: '9876543210',
    status: 'ACTIVE',
    lastActive: 'Just now',
    joinedDate: '2026-01-10'
  },
  {
    id: 'u-2',
    name: 'Tariq Khan',
    email: 'tariq@zaikajung.com',
    role: 'BRANCH_MANAGER',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung (Hyderabad)',
    phone: '9848022334',
    status: 'ACTIVE',
    lastActive: '10 mins ago',
    joinedDate: '2026-01-15'
  },
  {
    id: 'u-3',
    name: 'Vikram Sethi',
    email: 'vikram@bawarchigrand.com',
    role: 'RESTAURANT_OWNER',
    restaurantId: 'rest-002',
    restaurantName: 'Bawarchi Grand Biryani',
    phone: '9700119988',
    status: 'ACTIVE',
    lastActive: '1 hour ago',
    joinedDate: '2026-02-01'
  },
  {
    id: 'u-4',
    name: 'Chef Farhan',
    email: 'kitchen@zaikajung.com',
    role: 'STAFF',
    restaurantId: 'rest-001',
    restaurantName: 'Zaika Jung (Hyderabad)',
    phone: '9123456780',
    status: 'ACTIVE',
    lastActive: '5 mins ago',
    joinedDate: '2026-01-20'
  }
];

export const PlatformUsersPage: React.FC = () => {
  const [users, setUsers] = useState<PlatformUser[]>(INITIAL_PLATFORM_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.restaurantName && u.restaurantName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" /> Platform User Directory
          </h1>
          <p className="text-xs text-slate-400">Manage tenant owners, branch managers, staff accounts, and credentials access</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, or restaurant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition">
            <Plus className="w-3.5 h-3.5" />
            <span>Invite User</span>
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">User & Contact</th>
                <th className="px-4 py-3">Platform Role</th>
                <th className="px-4 py-3">Associated Restaurant Tenant</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Active</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/60 transition">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-white text-sm">{u.name}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3 text-slate-500" /> {u.email}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 text-[10px] font-bold">
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {u.restaurantName ? (
                      <span className="font-medium text-slate-200">{u.restaurantName}</span>
                    ) : (
                      <span className="text-slate-500 italic">Platform Level</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-slate-400 text-[11px]">{u.lastActive}</td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition">
                      Manage Access
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
