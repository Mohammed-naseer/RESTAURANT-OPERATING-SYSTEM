import React, { useState } from 'react';
import { 
  Building2, 
  Store, 
  DollarSign, 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Plus, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  CreditCard,
  FileText,
  History,
  Activity,
  Layers,
  MapPin,
  Eye,
  Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_RESTAURANTS_MULTI_TENANT } from '../../data/operationalData';
import { RestaurantTenant } from '../../types';
import { formatCurrency } from '../../utils';
import { AuditLogsPage } from './AuditLogsPage';
import { PlatformUsersPage } from './PlatformUsersPage';

export const SuperAdminPage: React.FC = () => {
  const [restaurants, setRestaurants] = useState<RestaurantTenant[]>(INITIAL_RESTAURANTS_MULTI_TENANT);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'RESTAURANTS' | 'USERS' | 'AUDIT_LOGS' | 'REVENUE'>('OVERVIEW');
  const [selectedRestaurantModal, setSelectedRestaurantModal] = useState<RestaurantTenant | null>(null);
  const navigate = useNavigate();

  const totalRestaurants = 48;
  const activeCount = 42;
  const ordersToday = 8421;
  const gmv = '₹18.4L';
  const platformRevenue = '₹2.1L';

  const filteredRestaurants = restaurants.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = selectedPlanFilter === 'ALL' || r.plan === selectedPlanFilter;
    return matchesSearch && matchesPlan;
  });

  const handleUpdateStatus = (id: string, newStatus: RestaurantTenant['status']) => {
    setRestaurants(restaurants.map(r => r.id === id ? { ...r, status: newStatus } : r));
    if (selectedRestaurantModal?.id === id) {
      setSelectedRestaurantModal({ ...selectedRestaurantModal, status: newStatus });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Super Admin Top Header */}
      <header className="h-16 bg-slate-950 border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm text-white tracking-wider uppercase">
              RMS Multi-Tenant Platform OS
            </h1>
            <p className="text-[11px] text-indigo-400 font-semibold">Super Admin Master Portal</p>
          </div>
        </div>

        {/* Global Super Admin Switcher Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 border border-slate-700 flex items-center gap-1.5 transition"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Switch to Zaika Jung (#001)</span>
          </button>

          <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
              SA
            </div>
            <span className="text-xs font-bold text-slate-200">Platform Admin</span>
          </div>
        </div>
      </header>

      {/* Super Admin Navigation Tabs */}
      <div className="bg-slate-950 border-b border-slate-800 px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'OVERVIEW'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Platform Overview
          </button>

          <button
            onClick={() => setActiveTab('RESTAURANTS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'RESTAURANTS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            Restaurants & Branches ({restaurants.length})
          </button>

          <button
            onClick={() => setActiveTab('USERS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'USERS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Platform Users
          </button>

          <button
            onClick={() => setActiveTab('AUDIT_LOGS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'AUDIT_LOGS'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Security & Audit Logs
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* TAB 1: PLATFORM OVERVIEW */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-6">
            {/* Super Admin Platform Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Restaurants</p>
                <h3 className="text-2xl font-black text-white mt-1">{totalRestaurants}</h3>
                <span className="text-[11px] text-slate-400">Total registered</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Active</p>
                <h3 className="text-2xl font-black text-emerald-400 mt-1">{activeCount}</h3>
                <span className="text-[11px] text-emerald-500 font-semibold">Live operational</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Orders Today</p>
                <h3 className="text-2xl font-black text-white mt-1">{ordersToday.toLocaleString()}</h3>
                <span className="text-[11px] text-indigo-400 font-semibold">Across all outlets</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Gross Sales (GMV)</p>
                <h3 className="text-2xl font-black text-amber-400 mt-1">{gmv}</h3>
                <span className="text-[11px] text-slate-400">Gross order value</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Platform SaaS Fees</p>
                <h3 className="text-2xl font-black text-emerald-400 mt-1">{platformRevenue}</h3>
                <span className="text-[11px] text-emerald-400 font-semibold">SaaS subscription MRR</span>
              </div>
            </div>

            {/* Platform Growth & Quick Health Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Subscription Tier Breakdown
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-900">
                    <span className="font-semibold text-slate-200">Enterprise Plans (₹8,999/mo)</span>
                    <span className="font-bold text-indigo-400">18 Restaurants</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-900">
                    <span className="font-semibold text-slate-200">Professional Plans (₹4,999/mo)</span>
                    <span className="font-bold text-indigo-400">22 Restaurants</span>
                  </div>
                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-900">
                    <span className="font-semibold text-slate-200">Starter Plans (₹2,499/mo)</span>
                    <span className="font-bold text-indigo-400">8 Restaurants</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" /> Platform Security & Multi-Tenant Status
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Database tenant isolation active. PostgreSQL schema separation enforced for all restaurant instances with JWT cryptographic role verification.
                </p>
                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-400">API Health: 99.98% uptime</span>
                  <button
                    onClick={() => setActiveTab('AUDIT_LOGS')}
                    className="text-xs font-bold text-indigo-400 hover:underline"
                  >
                    View Full Security Audit Trail →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RESTAURANT TENANT DIRECTORY & BRANCHES */}
        {(activeTab === 'OVERVIEW' || activeTab === 'RESTAURANTS') && (
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-white">Registered Restaurant Tenants & Multi-Branches</h2>
                <p className="text-xs text-slate-400">Manage tenant instances, suspend/reactivate accounts, and view performance</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search restaurant or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white w-56"
                  />
                </div>

                <button
                  onClick={() => alert('Add Tenant Modal (Simulated): In a production environment, this invites the restaurant owner and provisions a dedicated schema instance.')}
                  className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Onboard Restaurant</span>
                </button>
              </div>
            </div>

            {/* Tenants Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Tenant ID / Name</th>
                    <th className="px-4 py-3">Owner & Location</th>
                    <th className="px-4 py-3">Active Outlets / Tables</th>
                    <th className="px-4 py-3 font-bold">Today Orders</th>
                    <th className="px-4 py-3 font-bold">Monthly Volume</th>
                    <th className="px-4 py-3">SaaS Tier</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {filteredRestaurants.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-900/60 transition">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] bg-slate-800 text-indigo-300 px-1.5 py-0.5 rounded border border-slate-700">
                            {r.id}
                          </span>
                          <span className="font-bold text-white text-sm">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-slate-200 font-semibold">{r.ownerName}</p>
                        <p className="text-[11px] text-slate-400">{r.city}</p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-300">
                        {r.branches ? `${r.branches.length} Branches` : '1 Branch'} ({r.tablesCount} Tables)
                      </td>
                      <td className="px-4 py-3.5 font-bold text-amber-400">{r.activeOrdersToday}</td>
                      <td className="px-4 py-3.5 font-black text-white">{formatCurrency(r.monthlyRevenue)}</td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 text-[10px] font-bold">
                          {r.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 font-bold text-[11px] ${
                            r.status === 'ACTIVE'
                              ? 'text-emerald-400'
                              : r.status === 'PENDING'
                              ? 'text-amber-400'
                              : 'text-rose-400'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${r.status === 'ACTIVE' ? 'bg-emerald-400' : r.status === 'PENDING' ? 'bg-amber-400' : 'bg-rose-400'}`} />
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right space-x-1.5">
                        <button
                          onClick={() => setSelectedRestaurantModal(r)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => navigate('/admin/dashboard')}
                          className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                        >
                          View As Admin
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PLATFORM USERS */}
        {activeTab === 'USERS' && <PlatformUsersPage />}

        {/* TAB 4: AUDIT LOGS */}
        {activeTab === 'AUDIT_LOGS' && <AuditLogsPage />}
      </div>

      {/* Restaurant Tenant Details Modal */}
      {selectedRestaurantModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-950 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-800 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-indigo-400">{selectedRestaurantModal.id}</span>
                  <h3 className="text-lg font-bold text-white">{selectedRestaurantModal.name}</h3>
                </div>
                <p className="text-xs text-slate-400">{selectedRestaurantModal.tagline}</p>
              </div>

              <button
                onClick={() => setSelectedRestaurantModal(null)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Profile Overview */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-xl space-y-1">
                <span className="text-slate-500">Owner Contact</span>
                <p className="font-bold text-white">{selectedRestaurantModal.ownerName}</p>
                <p className="text-slate-400 font-mono">{selectedRestaurantModal.phone}</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl space-y-1">
                <span className="text-slate-500">Subscription Tier</span>
                <p className="font-bold text-indigo-400">{selectedRestaurantModal.plan} Plan</p>
                <p className="text-slate-400">Joined {selectedRestaurantModal.joinedDate}</p>
              </div>
            </div>

            {/* Branches Section */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Operational Branches ({selectedRestaurantModal.branches ? selectedRestaurantModal.branches.length : 1})
              </h4>
              <div className="space-y-2">
                {(selectedRestaurantModal.branches || [
                  { id: 'b-1', name: 'Main Boulevard Branch', city: selectedRestaurantModal.city, manager: selectedRestaurantModal.ownerName, status: 'ACTIVE' }
                ]).map((b: any) => (
                  <div key={b.id} className="p-2.5 bg-slate-900 rounded-lg flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white">{b.name}</p>
                      <p className="text-[11px] text-slate-400">{b.city} • Manager: {b.manager}</p>
                    </div>
                    <span className="text-emerald-400 font-bold text-[10px] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Administrative Status Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdateStatus(selectedRestaurantModal.id, 'ACTIVE')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs"
                >
                  Approve / Activate
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedRestaurantModal.id, 'SUSPENDED')}
                  className="px-3 py-1.5 rounded-lg bg-rose-900 hover:bg-rose-800 text-rose-200 font-bold text-xs"
                >
                  Suspend Tenant
                </button>
              </div>

              <button
                onClick={() => {
                  setSelectedRestaurantModal(null);
                  navigate('/admin/dashboard');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
              >
                Open Terminal →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
