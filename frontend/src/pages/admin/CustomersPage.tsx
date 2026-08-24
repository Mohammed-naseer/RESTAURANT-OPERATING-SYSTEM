import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Phone, 
  ShoppingBag, 
  IndianRupee, 
  Star, 
  Award, 
  Calendar,
  Eye,
  Gift
} from 'lucide-react';
import { formatCurrency } from '../../utils';

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  favoriteDishes: string[];
  loyaltyPoints: number;
  tier: 'PLATINUM' | 'GOLD' | 'SILVER' | 'REGULAR';
}

export const INITIAL_CUSTOMERS: CustomerProfile[] = [
  {
    id: 'cust-1',
    name: 'Rahul Verma',
    phone: '9845012345',
    totalOrders: 18,
    totalSpent: 12450,
    lastOrderDate: '2026-08-24',
    favoriteDishes: ['Chicken Biryani Single', 'Tandoori Chicken', 'Butter Naan'],
    loyaltyPoints: 620,
    tier: 'PLATINUM'
  },
  {
    id: 'cust-2',
    name: 'Dr. Srinivas Rao',
    phone: '9880011223',
    totalOrders: 14,
    totalSpent: 16800,
    lastOrderDate: '2026-08-24',
    favoriteDishes: ['Chicken Biryani Family Pack', 'Butter Chicken', 'Chicken Lollipop'],
    loyaltyPoints: 840,
    tier: 'PLATINUM'
  },
  {
    id: 'cust-3',
    name: 'Kavita Reddy',
    phone: '9700334455',
    totalOrders: 9,
    totalSpent: 7200,
    lastOrderDate: '2026-08-24',
    favoriteDishes: ['Mutton Biryani Full', 'Chicken Majestic'],
    loyaltyPoints: 360,
    tier: 'GOLD'
  },
  {
    id: 'cust-4',
    name: 'Sameer Baig',
    phone: '9123450099',
    totalOrders: 6,
    totalSpent: 4800,
    lastOrderDate: '2026-08-24',
    favoriteDishes: ['Chicken 65 Special Biryani', 'Spl. Cheese Chicken Shawarma'],
    loyaltyPoints: 240,
    tier: 'SILVER'
  },
  {
    id: 'cust-5',
    name: 'Ananya Sharma',
    phone: '9848099887',
    totalOrders: 4,
    totalSpent: 3100,
    lastOrderDate: '2026-08-23',
    favoriteDishes: ['Butter Chicken', 'Garlic Naan', 'Paneer Tikka'],
    loyaltyPoints: 150,
    tier: 'REGULAR'
  }
];

export const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Customer Database & Loyalty CRM</h1>
          <p className="text-xs text-slate-500">Track dining frequency, favorite orders, customer lifetime value, and reward points</p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 w-64 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Repeat Customer Rate</p>
          <h3 className="text-2xl font-black text-emerald-700 mt-1">68.4%</h3>
          <span className="text-xs text-slate-500">Loyal dining guests</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Avg Lifetime Value (LTV)</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">₹8,870</h3>
          <span className="text-xs text-emerald-600 font-semibold">Across 9.2 avg orders</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Active Loyalty Members</p>
          <h3 className="text-2xl font-black text-amber-600 mt-1">142 Registered</h3>
          <span className="text-xs text-slate-400">Earning 1 pt per ₹20 spent</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Top Favorite Dish</p>
          <h3 className="text-lg font-black text-slate-900 mt-1 line-clamp-1">Chicken Biryani Single</h3>
          <span className="text-xs text-slate-400">Chosen by 72% guests</span>
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
            Guest Spending Directory
          </h3>
          <span className="text-xs text-slate-400">Captured automatically during POS & QR settlements</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase text-[10px] font-bold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Customer Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Loyalty Tier</th>
                <th className="px-4 py-3 font-bold">Total Orders</th>
                <th className="px-4 py-3 font-bold">Total Spending</th>
                <th className="px-4 py-3">Favorite Dishes</th>
                <th className="px-4 py-3">Last Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredCustomers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-bold text-slate-900">{c.name}</td>
                  <td className="px-4 py-3 font-mono text-slate-600">{c.phone}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        c.tier === 'PLATINUM'
                          ? 'bg-purple-100 text-purple-900 border border-purple-300'
                          : c.tier === 'GOLD'
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : c.tier === 'SILVER'
                          ? 'bg-slate-200 text-slate-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {c.tier} ({c.loyaltyPoints} pts)
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">{c.totalOrders} orders</td>
                  <td className="px-4 py-3 font-black text-slate-950">
                    {formatCurrency(c.totalSpent)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {c.favoriteDishes.map((dish, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded text-[10px]">
                          {dish}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400 font-mono">{c.lastOrderDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
