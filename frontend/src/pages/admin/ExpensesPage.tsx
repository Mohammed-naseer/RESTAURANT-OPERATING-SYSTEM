import React, { useState } from 'react';
import { 
  TrendingDown, 
  Plus, 
  Calendar, 
  Trash2, 
  DollarSign, 
  CreditCard, 
  Filter,
  PieChart as PieIcon
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Expense } from '../../types';
import { formatCurrency } from '../../utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const ExpensesPage: React.FC = () => {
  const { expenses, addExpense, deleteExpense } = useRestaurantStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState<Omit<Expense, 'id'>>({
    title: '',
    category: 'INGREDIENTS',
    amount: 1000,
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'UPI',
    notes: ''
  });

  const categories = [
    { label: 'All Expenses', value: 'ALL' },
    { label: 'Ingredients', value: 'INGREDIENTS' },
    { label: 'Staff Payroll', value: 'STAFF_PAYROLL' },
    { label: 'Gas & LPG', value: 'GAS' },
    { label: 'Packaging', value: 'PACKAGING' },
    { label: 'Maintenance', value: 'MAINTENANCE' },
    { label: 'Electricity & Rent', value: 'RENT' }
  ];

  const filteredExpenses = expenses.filter(
    (e) => selectedCategory === 'ALL' || e.category === selectedCategory
  );

  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Category breakdown for chart
  const categoryTotals: Record<string, number> = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  const chartData = Object.entries(categoryTotals).map(([cat, total]) => ({
    name: cat.replace('_', ' '),
    value: total
  }));

  const COLORS = ['#f97316', '#3b82f6', '#10b981', '#eab308', '#8b5cf6', '#ec4899'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    addExpense(form);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Operational Expense Management</h1>
          <p className="text-xs text-slate-500">Record recurring utility bills, raw supplier procurement, packaging, and payroll</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      {/* Overview Cards & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-surface-800 rounded-xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Monthly Recorded Expenses</p>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-2">
              {formatCurrency(totalExpense)}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Across {expenses.length} operational disbursements</p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-surface-700 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Highest Category:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">Staff Payroll & Labour</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Raw Ingredients:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {formatCurrency(categoryTotals['INGREDIENTS'] || 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-surface-800 rounded-xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Cost Distribution Breakdown</h3>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white dark:bg-surface-800 rounded-xl border border-slate-200/80 dark:border-surface-700 shadow-subtle overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-surface-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setSelectedCategory(c.value)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === c.value
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-surface-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-surface-700/50 text-slate-500 uppercase text-[10px] font-semibold border-b border-slate-100 dark:border-surface-700">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Expense Title / Vendor</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3 font-bold text-right">Amount</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-surface-700">
            {filteredExpenses.map((exp) => (
              <tr key={exp.id} className="hover:bg-slate-50/50 dark:hover:bg-surface-700/30">
                <td className="px-4 py-3 text-slate-400 font-mono">{exp.date}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900 dark:text-white">{exp.title}</p>
                  {exp.notes && <p className="text-[10px] text-slate-400">{exp.notes}</p>}
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-surface-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                    {exp.category.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{exp.paymentMethod}</td>
                <td className="px-4 py-3 text-right font-black text-slate-900 dark:text-white">
                  {formatCurrency(exp.amount)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => deleteExpense(exp.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-surface-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Record New Expense</h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Expense Title / Vendor</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Heritage Milk Supply / LPG Gas Refill"
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  >
                    <option value="INGREDIENTS">Ingredients</option>
                    <option value="GAS">Gas / LPG</option>
                    <option value="STAFF_PAYROLL">Staff Payroll</option>
                    <option value="PACKAGING">Packaging</option>
                    <option value="MAINTENANCE">Maintenance</option>
                    <option value="ELECTRICITY">Electricity</option>
                    <option value="RENT">Rent</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Payment Method</label>
                <select
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as any })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                >
                  <option value="UPI">UPI</option>
                  <option value="BANK_TRANSFER">Bank Transfer / NEFT</option>
                  <option value="CASH">Cash</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Notes / Invoice #</label>
                <input
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional bill number or supplier notes"
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-sm"
                >
                  Record Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
