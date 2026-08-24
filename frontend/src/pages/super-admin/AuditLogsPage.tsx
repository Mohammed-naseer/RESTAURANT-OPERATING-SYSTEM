import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertTriangle, 
  Download,
  Calendar,
  User
} from 'lucide-react';
import { AuditLogEntry } from '../../types';

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-24 22:45:10',
    user: 'Naseer (Super Admin)',
    userRole: 'SUPER_ADMIN',
    action: 'Approved Restaurant Registration',
    resource: 'Restaurant #004 (Coastal Spice & Fish Handi)',
    ipAddress: '103.112.45.18',
    status: 'SUCCESS'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-24 22:15:32',
    user: 'Tariq Khan (Manager)',
    userRole: 'MANAGER',
    action: 'Modified Table Order Dishes',
    resource: 'Order #ZJ-1043 (Table T05)',
    ipAddress: '192.168.1.42',
    status: 'SUCCESS'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-24 21:50:00',
    user: 'Imran (Cashier)',
    userRole: 'CASHIER',
    action: 'Applied 15% Promotional Discount',
    resource: 'Bill #ZJ-1041 (Discount: ₹97.50)',
    ipAddress: '192.168.1.10',
    status: 'SUCCESS'
  },
  {
    id: 'log-4',
    timestamp: '2026-08-24 20:30:14',
    user: 'Chef Farhan (Kitchen)',
    userRole: 'KITCHEN',
    action: 'Logged Raw Ingredient Wastage',
    resource: '0.8kg Malai Paneer (Prep Overheat)',
    ipAddress: '192.168.1.18',
    status: 'WARNING'
  },
  {
    id: 'log-5',
    timestamp: '2026-08-24 19:10:05',
    user: 'System Bot (AI Intelligence)',
    userRole: 'SYSTEM',
    action: 'Generated Poultry Food Cost Spike Alert',
    resource: 'Inventory (Fresh Chicken +7.8%)',
    ipAddress: '127.0.0.1',
    status: 'SUCCESS'
  }
];

export const AuditLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(
    (l) =>
      l.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.resource.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" /> Platform Security & Audit Trail
          </h1>
          <p className="text-xs text-slate-400">Immutable administrative activity logs, authorization traces, and security records</p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search action, user, or resource..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">User & Role</th>
                <th className="px-4 py-3">Action Executed</th>
                <th className="px-4 py-3">Affected Resource</th>
                <th className="px-4 py-3">IP Address</th>
                <th className="px-4 py-3">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredLogs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-900/60 transition">
                  <td className="px-4 py-3.5 font-mono text-slate-400 text-[11px]">{l.timestamp}</td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-white">{l.user}</p>
                    <span className="text-[10px] text-indigo-400 font-mono">{l.userRole}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-100">{l.action}</td>
                  <td className="px-4 py-3.5 text-slate-300 font-medium">{l.resource}</td>
                  <td className="px-4 py-3.5 font-mono text-slate-400 text-[11px]">{l.ipAddress}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        l.status === 'SUCCESS'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}
                    >
                      {l.status}
                    </span>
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
