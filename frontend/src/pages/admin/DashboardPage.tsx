import React from 'react';
import { 
  DollarSign, 
  ShoppingBag, 
  Grid3X3, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Sparkles,
  ChevronRight,
  UtensilsCrossed,
  ArrowUpRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRestaurantStore } from '../../store/restaurantStore';
import { formatCurrency } from '../../utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export const DashboardPage: React.FC = () => {
  const { orders, tables, ingredients, wastageLogs, aiInsights } = useRestaurantStore();
  const navigate = useNavigate();

  // Metrics
  const todayRevenue = 28450;
  const activeOrdersCount = orders.filter(o => o.status !== 'COMPLETED' && o.status !== 'CANCELLED').length;
  const totalOrdersCount = 86;
  const occupiedTablesCount = tables.filter(t => t.status !== 'AVAILABLE').length;
  const totalTablesCount = 20;
  const avgOrderValue = 331;
  const estProfit = 7840;

  // Live order status breakdown
  const statusCounts = {
    NEW: orders.filter(o => o.status === 'NEW').length || 4,
    PREPARING: orders.filter(o => o.status === 'PREPARING' || o.status === 'ACCEPTED').length || 8,
    READY: orders.filter(o => o.status === 'READY').length || 5,
    SERVED: orders.filter(o => o.status === 'SERVED').length || 12,
  };

  // Hourly Sales Data (Clean line/area)
  const hourlyData = [
    { time: '12 PM', orders: 6, sales: 2400 },
    { time: '1 PM', orders: 18, sales: 6200 },
    { time: '2 PM', orders: 14, sales: 4800 },
    { time: '3 PM', orders: 4, sales: 1200 },
    { time: '4 PM', orders: 3, sales: 950 },
    { time: '5 PM', orders: 6, sales: 1800 },
    { time: '6 PM', orders: 11, sales: 3600 },
    { time: '7 PM', orders: 20, sales: 7400 },
    { time: '8 PM', orders: 28, sales: 10400 },
    { time: '9 PM', orders: 22, sales: 8100 },
    { time: '10 PM', orders: 10, sales: 3200 },
  ];

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* 1. KPI ROW (High contrast, compact cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* TODAY'S SALES */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Today's Sales
          </p>
          <div className="my-1.5">
            <h3 className="text-2xl font-black text-slate-950 tracking-tight">
              {formatCurrency(todayRevenue)}
            </h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 mt-1 border border-emerald-200">
              ↑ 12.4% vs yesterday
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">86 orders finalized</span>
        </div>

        {/* ORDERS */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Orders
          </p>
          <div className="my-1.5">
            <h3 className="text-2xl font-black text-slate-950 tracking-tight">
              {totalOrdersCount}
            </h3>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 mt-1 border border-blue-200">
              {activeOrdersCount} currently active
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">Avg ticket: ₹331</span>
        </div>

        {/* TABLES */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Tables
          </p>
          <div className="my-1.5">
            <h3 className="text-2xl font-black text-slate-950 tracking-tight">
              {occupiedTablesCount} / {totalTablesCount}
            </h3>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 mt-1 border border-amber-200">
              60% occupancy
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">1 Bill Requested</span>
        </div>

        {/* AVG ORDER VALUE */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Avg Order Value
          </p>
          <div className="my-1.5">
            <h3 className="text-2xl font-black text-slate-950 tracking-tight">
              {formatCurrency(avgOrderValue)}
            </h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 mt-1 border border-emerald-200">
              ↑ ₹24 basket growth
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">2.4 dishes / bill</span>
        </div>

        {/* EST. PROFIT */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Est. Profit
          </p>
          <div className="my-1.5">
            <h3 className="text-2xl font-black text-emerald-700 tracking-tight">
              {formatCurrency(estProfit)}
            </h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 mt-1 border border-emerald-200">
              27.5% Net Margin
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">After food & expenses</span>
        </div>
      </div>

      {/* 2. LIVE OPERATIONS ROW (NEW, PREPARING, READY, SERVED) */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
            Live Order Status
          </h3>
          <button
            onClick={() => navigate('/admin/orders')}
            className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
          >
            Open Order Operations <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => navigate('/admin/orders')}
            className="p-3 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-left transition"
          >
            <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider">NEW</span>
            <p className="text-2xl font-black text-blue-900 mt-1">{statusCounts.NEW}</p>
            <span className="text-[10px] text-blue-700 font-medium">Awaiting acceptance</span>
          </button>

          <button
            onClick={() => navigate('/admin/kitchen')}
            className="p-3 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-left transition"
          >
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">PREPARING</span>
            <p className="text-2xl font-black text-amber-900 mt-1">{statusCounts.PREPARING}</p>
            <span className="text-[10px] text-amber-700 font-medium">In kitchen cook stations</span>
          </button>

          <button
            onClick={() => navigate('/admin/orders')}
            className="p-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-left transition"
          >
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">READY</span>
            <p className="text-2xl font-black text-emerald-900 mt-1">{statusCounts.READY}</p>
            <span className="text-[10px] text-emerald-700 font-medium">Ready to serve guests</span>
          </button>

          <button
            onClick={() => navigate('/admin/billing')}
            className="p-3 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-left transition"
          >
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">SERVED</span>
            <p className="text-2xl font-black text-slate-900 mt-1">{statusCounts.SERVED}</p>
            <span className="text-[10px] text-slate-500 font-medium">Dining & billing</span>
          </button>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: Table Overview (Left) + Business Alerts & AI Insight (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Compact Table Overview Grid (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  Tables
                </h3>
                <p className="text-[11px] text-slate-500">Live 2D seating status</p>
              </div>
              <button
                onClick={() => navigate('/admin/tables')}
                className="text-xs font-bold text-amber-700 hover:text-amber-800"
              >
                Floor Map →
              </button>
            </div>

            {/* Table status legend */}
            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 mb-3 pb-2 border-b border-slate-100">
              <span className="flex items-center gap-1">🟢 Available</span>
              <span className="flex items-center gap-1">🔴 Occupied</span>
              <span className="flex items-center gap-1">🟡 Bill Requested</span>
            </div>

            {/* Compact Table Cells */}
            <div className="grid grid-cols-4 gap-2">
              {tables.slice(0, 12).map((t) => {
                const isOcc = t.status === 'OCCUPIED' || t.status === 'PREPARING' || t.status === 'ORDERING';
                const isBill = t.status === 'BILL_REQUESTED';
                const dot = isBill ? '🟡' : isOcc ? '🔴' : '🟢';

                return (
                  <button
                    key={t.id}
                    onClick={() => navigate('/admin/tables')}
                    className={`p-2 rounded-lg border text-center transition flex flex-col items-center justify-between ${
                      isBill
                        ? 'bg-amber-50 border-amber-300 font-bold'
                        : isOcc
                        ? 'bg-slate-50 border-slate-300 font-semibold'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900">{t.name}</span>
                    <span className="text-sm my-0.5">{dot}</span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {isOcc ? 'Occ' : isBill ? 'Bill' : 'Open'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 text-center">
            <span className="text-[11px] text-slate-500 font-medium">
              Click any table to open current running order & bill
            </span>
          </div>
        </div>

        {/* Business Alerts + AI Insight (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Business Alerts */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Business Alerts
              </h3>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded">
                3 Action Items
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start justify-between">
                <div>
                  <p className="font-bold text-amber-950">⚠ Chicken cost increased 7.8%</p>
                  <p className="text-amber-800 text-[11px]">Wholesale rose to ₹180/kg. Review supplier pricing.</p>
                </div>
                <button
                  onClick={() => navigate('/admin/inventory')}
                  className="text-[11px] font-bold text-amber-900 underline ml-2 whitespace-nowrap"
                >
                  Review
                </button>
              </div>

              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 flex items-start justify-between">
                <div>
                  <p className="font-bold text-rose-950">⚠ Food wastage ₹628 today</p>
                  <p className="text-rose-800 text-[11px]">Mainly poultry prep error & excess paneer.</p>
                </div>
                <button
                  onClick={() => navigate('/admin/inventory')}
                  className="text-[11px] font-bold text-rose-900 underline ml-2 whitespace-nowrap"
                >
                  Wastage
                </button>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between">
                <div>
                  <p className="font-bold text-slate-900">⚠ 5 ingredients below minimum stock</p>
                  <p className="text-slate-600 text-[11px]">Rice (8kg), Oil (3L), Paneer (2kg) need attention.</p>
                </div>
                <button
                  onClick={() => navigate('/admin/inventory')}
                  className="text-[11px] font-bold text-slate-900 underline ml-2 whitespace-nowrap"
                >
                  View Inventory
                </button>
              </div>
            </div>
          </div>

          {/* AI Business Insight (Compact & Concise) */}
          <div className="bg-slate-950 text-white rounded-xl p-4 border border-slate-800 shadow-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
                AI Business Insight
              </span>
              <span className="text-[10px] text-slate-400">Shift Analysis</span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              Chicken dishes generated <strong>64% of today's revenue</strong>. Chicken cost increased <strong>7.8%</strong> this week. Review portion sizes and supplier pricing.
            </p>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => navigate('/admin/ai-advisor')}
                className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                View Analysis <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => navigate('/admin/ai-advisor')}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3 py-1 rounded-md transition"
              >
                Ask AI Advisor
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. BOTTOM SECTION: Sales Chart & Today's Profit Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sales Today Chart (8 cols) */}
        <div className="lg:col-span-8 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                Sales Today
              </h3>
              <p className="text-xs text-slate-500">Hourly revenue & order progression</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
              Peak: 8:00 PM – 9:30 PM
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, 'Sales']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#d97706" strokeWidth={2.5} fillOpacity={1} fill="url(#salesColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Profit Breakdown (4 cols) */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-1">
              Today's P&L Breakdown
            </h3>
            <p className="text-xs text-slate-500 mb-4">Direct cost contribution percentage</p>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between font-bold text-slate-900 pb-1.5 border-b border-slate-100">
                <span>Revenue</span>
                <span>₹28,450 (100%)</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Food Cost</span>
                <span className="font-semibold text-rose-700">₹11,200 (39.4%)</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Staff Wages</span>
                <span className="font-semibold text-slate-900">₹5,000 (17.5%)</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Other Expenses (LPG/Rent)</span>
                <span className="font-semibold text-slate-900">₹4,410 (15.5%)</span>
              </div>
              <div className="pt-2 border-t-2 border-slate-900 flex justify-between text-sm font-black text-slate-950">
                <span>Estimated Profit</span>
                <span className="text-emerald-700">₹7,840 (27.6%)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-center">
            <button
              onClick={() => navigate('/admin/analytics')}
              className="text-xs font-bold text-amber-700 hover:underline"
            >
              Full Financial Report →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
