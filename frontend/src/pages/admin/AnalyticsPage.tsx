import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  ShoppingBag, 
  Percent, 
  Users, 
  Clock,
  ArrowUpRight,
  Download
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { MetricCard } from '../../components/common/MetricCard';
import { formatCurrency } from '../../utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const { orders, expenses } = useRestaurantStore();
  const [timeFilter, setTimeFilter] = useState<'TODAY' | '7_DAYS' | '30_DAYS'>('7_DAYS');

  const sevenDaysRevenue = [
    { day: 'Mon', revenue: 42500, expenses: 18000, profit: 24500, foodCostPct: 38 },
    { day: 'Tue', revenue: 38900, expenses: 16500, profit: 22400, foodCostPct: 37 },
    { day: 'Wed', revenue: 45200, expenses: 19000, profit: 26200, foodCostPct: 39 },
    { day: 'Thu', revenue: 49800, expenses: 21000, profit: 28800, foodCostPct: 36 },
    { day: 'Fri', revenue: 68400, expenses: 26500, profit: 41900, foodCostPct: 35 },
    { day: 'Sat', revenue: 84200, expenses: 31000, profit: 53200, foodCostPct: 34 },
    { day: 'Sun', revenue: 92500, expenses: 34000, profit: 58500, foodCostPct: 33 },
  ];

  const categoryShare = [
    { name: "Biryani's", value: 44, color: '#f97316' },
    { name: 'Chicken Curries', value: 20, color: '#eab308' },
    { name: 'Tandoori & Kebabs', value: 16, color: '#ef4444' },
    { name: 'Chinese Starters', value: 12, color: '#3b82f6' },
    { name: 'Rotis & Breads', value: 8, color: '#10b981' },
  ];

  const paymentBreakdown = [
    { name: 'UPI QR (GPay / PhonePe / Paytm)', value: 68, color: '#3b82f6' },
    { name: 'Cash', value: 22, color: '#10b981' },
    { name: 'Credit / Debit Card POS', value: 10, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Business Intelligence & Profit Analytics</h1>
          <p className="text-xs text-slate-500">Comprehensive P&L, sales mix contribution, peak hours, and payment method share</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 dark:bg-surface-800 p-1 rounded-xl">
            {(['TODAY', '7_DAYS', '30_DAYS'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  timeFilter === t
                    ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {t === 'TODAY' ? 'Today' : t === '7_DAYS' ? 'Last 7 Days' : 'Last 30 Days'}
              </button>
            ))}
          </div>

          <button className="p-2 rounded-xl border border-slate-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export Excel / PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="7-Day Gross Sales"
          value="₹4,21,500"
          change="+18.4% vs last week"
          isPositive={true}
          icon={DollarSign}
          accentColor="emerald"
          subtitle="Avg ₹60.2k daily"
        />
        <MetricCard
          title="Estimated Net Profit"
          value="₹2,55,400"
          change="60.5% Net Margin"
          isPositive={true}
          icon={TrendingUp}
          accentColor="blue"
          subtitle="After raw food & expenses"
        />
        <MetricCard
          title="Average Food Cost %"
          value="35.4%"
          change="-2.1% improvement"
          isPositive={true}
          icon={Percent}
          accentColor="orange"
          subtitle="Target: ≤36.0%"
        />
        <MetricCard
          title="Average Dine-in Ticket"
          value="₹740"
          change="+₹65 basket growth"
          isPositive={true}
          icon={ShoppingBag}
          accentColor="purple"
          subtitle="2.8 dishes / order"
        />
      </div>

      {/* Main Revenue vs Expense vs Profit Bar Chart */}
      <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-slate-200/80 dark:border-surface-700 shadow-subtle">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Revenue vs Operations Cost vs Profit (₹)</h3>
            <p className="text-xs text-slate-500">Daily gross takings compared against recorded procurement & operational disbursements</p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sevenDaysRevenue} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip
                formatter={(val: any, name: any) => [
                  `₹${val}`,
                  name === 'revenue' ? 'Sales Revenue' : name === 'expenses' ? 'Disbursements' : 'Net Contribution'
                ]}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="revenue" fill="#f97316" radius={[4, 4, 0, 0]} name="revenue" />
              <Bar dataKey="expenses" fill="#94a3b8" radius={[4, 4, 0, 0]} name="expenses" />
              <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Pie Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Menu Category */}
        <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-slate-200/80 dark:border-surface-700 shadow-subtle">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Sales Volume by Menu Category</h3>
          <p className="text-xs text-slate-500 mb-4">Biryanis and Chicken curries dominate 64% of gross sales</p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryShare} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                    {categoryShare.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs flex-1 w-full">
              {categoryShare.map((c) => (
                <div key={c.name} className="flex items-center justify-between p-1.5 rounded bg-slate-50 dark:bg-surface-700/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="font-medium text-slate-800 dark:text-slate-200">{c.name}</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods Share */}
        <div className="bg-white dark:bg-surface-800 p-6 rounded-2xl border border-slate-200/80 dark:border-surface-700 shadow-subtle">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Payment Method Distribution</h3>
          <p className="text-xs text-slate-500 mb-4">Digital UPI channels make up over two-thirds of settled transactions</p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={paymentBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                    {paymentBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs flex-1 w-full">
              {paymentBreakdown.map((p) => (
                <div key={p.name} className="flex items-center justify-between p-1.5 rounded bg-slate-50 dark:bg-surface-700/30">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="font-medium text-slate-800 dark:text-slate-200">{p.name}</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
