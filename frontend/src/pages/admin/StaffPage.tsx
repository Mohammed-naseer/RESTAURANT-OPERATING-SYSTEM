import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  UserPlus, 
  KeyRound, 
  Check, 
  Clock, 
  Phone,
  AlertCircle
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Role, StaffMember } from '../../types';

export const StaffPage: React.FC = () => {
  const { staffList, currentRole, setCurrentRole, updateStaffRole } = useRestaurantStore();
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  const roles: { role: Role; description: string; permissions: string[] }[] = [
    {
      role: 'OWNER',
      description: 'Full restaurant oversight, financial P&L, AI business intelligence, settings, and role management',
      permissions: ['All Operations', 'Financial Analytics', 'AI Diagnostics', 'Menu Pricing', 'Staff Payroll']
    },
    {
      role: 'MANAGER',
      description: 'Floor management, discounts, table transfers, inventory adjustments, and order modifications',
      permissions: ['Table Transfers', 'Issue Discounts', 'Inventory Reorders', 'Staff Attendance', 'Void Tickets']
    },
    {
      role: 'CASHIER',
      description: 'POS Billing terminal, cash/UPI settlement, split bills, and printed tax invoices',
      permissions: ['POS Terminal', 'Collect Payments', 'Print Invoices', 'Split Bills']
    },
    {
      role: 'KITCHEN',
      description: 'Dedicated Kitchen Display System (KDS) for ticket prep, timers, and marking dishes ready',
      permissions: ['View KDS Tickets', 'Mark Preparing', 'Mark Dish Ready', 'View Special Notes']
    },
    {
      role: 'WAITER',
      description: 'Floor tablet interface for taking customer orders, serving dishes, and calling bills',
      permissions: ['Take Dine-in Orders', 'Serve Ready Tickets', 'Request Table Bill', 'Check Table Status']
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Staff Management & Role Access Control</h1>
          <p className="text-xs text-slate-500">Manage employee PINs, assign operational roles, and enforce security permissions</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
            Active Simulator Role: {currentRole}
          </span>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staffList.map((member) => (
          <div
            key={member.id}
            className="bg-white dark:bg-surface-800 rounded-2xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{member.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3" /> {member.phone}
                  </p>
                </div>

                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">
                  {member.role}
                </span>
              </div>

              <div className="mt-3 p-2.5 bg-slate-50 dark:bg-surface-700/40 rounded-xl space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Shift Schedule:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{member.shift}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Terminal PIN:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">•••• ({member.pin})</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-surface-700 flex items-center justify-between">
              <button
                onClick={() => setCurrentRole(member.role)}
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
              >
                Switch View to {member.role} →
              </button>

              <select
                value={member.role}
                onChange={(e) => updateStaffRole(member.id, e.target.value as Role)}
                className="p-1.5 text-xs bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white font-semibold"
              >
                <option value="OWNER">Owner</option>
                <option value="MANAGER">Manager</option>
                <option value="CASHIER">Cashier</option>
                <option value="KITCHEN">Kitchen</option>
                <option value="WAITER">Waiter</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Role Matrix Reference */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" /> Role-Based Permission Architecture
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {roles.map((r) => (
            <div key={r.role} className="p-4 rounded-xl bg-slate-50 dark:bg-surface-700/40 border border-slate-200/60 dark:border-surface-600">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{r.role}</span>
              <p className="text-slate-500 mt-1 mb-2 leading-relaxed">{r.description}</p>
              <div className="flex flex-wrap gap-1">
                {r.permissions.map((p) => (
                  <span key={p} className="px-1.5 py-0.5 rounded bg-white dark:bg-surface-600 text-[10px] font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-surface-500">
                    ✓ {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
