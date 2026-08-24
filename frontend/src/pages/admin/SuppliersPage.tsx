import React, { useState } from 'react';
import { 
  Truck, 
  Plus, 
  Search, 
  Phone, 
  IndianRupee, 
  Clock, 
  ShoppingBag, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  CreditCard
} from 'lucide-react';
import { Supplier } from '../../types';
import { formatCurrency } from '../../utils';

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    restaurantId: 'rest-001',
    name: 'National Poultry & Fresh Cuts',
    category: 'Fresh Chicken & Mutton',
    phone: '9848011223',
    contactPerson: 'Mahesh Goud',
    productsSupplied: ['Fresh Farm Chicken', 'Baby Goat Mutton', 'Fresh Eggs'],
    totalPurchases: 184000,
    outstandingBalance: 14200,
    lastPurchaseDate: '2026-08-24'
  },
  {
    id: 'sup-2',
    restaurantId: 'rest-001',
    name: 'Heritage Dairy Supply Co.',
    category: 'Dairy, Butter & Malai',
    phone: '9876543110',
    contactPerson: 'Ramesh Reddy',
    productsSupplied: ['Malai Paneer', 'Amul Butter', 'Fresh Cooking Cream', 'Dahi / Curd'],
    totalPurchases: 92000,
    outstandingBalance: 3800,
    lastPurchaseDate: '2026-08-24'
  },
  {
    id: 'sup-3',
    restaurantId: 'rest-001',
    name: 'Royal Wholesale Rice & Grains',
    category: 'Grains & Cooking Oils',
    phone: '9440012345',
    contactPerson: 'Suresh Agarwal',
    productsSupplied: ['Daawat Classic Basmati Rice', 'Fortune Sunflower Oil', 'Pure Ghee'],
    totalPurchases: 145000,
    outstandingBalance: 0,
    lastPurchaseDate: '2026-08-20'
  },
  {
    id: 'sup-4',
    restaurantId: 'rest-001',
    name: 'Hyderabad Mandi Fresh Produce',
    category: 'Vegetables & Onions',
    phone: '9700114455',
    contactPerson: 'Irfan Bhai',
    productsSupplied: ['Red Onions Grade A', 'Ripe Tomatoes', 'Ginger Garlic', 'Mint & Coriander'],
    totalPurchases: 68000,
    outstandingBalance: 2400,
    lastPurchaseDate: '2026-08-24'
  },
  {
    id: 'sup-5',
    restaurantId: 'rest-001',
    name: 'EcoPack Meal Containers Ltd',
    category: 'Packaging Boxes & Handis',
    phone: '9885098765',
    contactPerson: 'Vikram Mehta',
    productsSupplied: ['Handi Takeaway Boxes', 'Foil Seal Bags', 'Cutlery Packs'],
    totalPurchases: 34000,
    outstandingBalance: 6000,
    lastPurchaseDate: '2026-08-21'
  }
];

export const SuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState<number>(0);

  const [form, setForm] = useState<Omit<Supplier, 'id' | 'totalPurchases' | 'outstandingBalance' | 'lastPurchaseDate'>>({
    restaurantId: 'rest-001',
    name: '',
    category: 'Meat & Poultry',
    phone: '',
    contactPerson: '',
    productsSupplied: []
  });

  const [productsInput, setProductsInput] = useState('');

  const filteredSuppliers = suppliers.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalOutstanding = suppliers.reduce((s, sup) => s + sup.outstandingBalance, 0);

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    const newSup: Supplier = {
      ...form,
      id: `sup-${Date.now()}`,
      productsSupplied: productsInput.split(',').map((p) => p.trim()).filter(Boolean),
      totalPurchases: 0,
      outstandingBalance: 0,
      lastPurchaseDate: new Date().toISOString().split('T')[0]
    };

    setSuppliers([newSup, ...suppliers]);
    setIsModalOpen(false);
  };

  const handleRecordPayment = () => {
    if (!selectedSupplier || payAmount <= 0) return;
    setSuppliers(suppliers.map(s => 
      s.id === selectedSupplier.id 
        ? { ...s, outstandingBalance: Math.max(0, s.outstandingBalance - payAmount) } 
        : s
    ));
    setIsPayModalOpen(false);
    setSelectedSupplier(null);
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Supplier Directory & Procurement</h1>
          <p className="text-xs text-slate-500">Manage vendor contact details, purchase ledger, and outstanding balances</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search supplier, item, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 w-60 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <button
            onClick={() => {
              setForm({
                restaurantId: 'rest-001',
                name: '',
                category: 'Meat & Poultry',
                phone: '',
                contactPerson: '',
                productsSupplied: []
              });
              setProductsInput('');
              setIsModalOpen(true);
            }}
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            Add Supplier
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Active Suppliers</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">{suppliers.length} Vendors</h3>
          <span className="text-xs text-slate-500">Poultry, dairy, grain & packaging</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Total Procurement (This Month)</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">
            {formatCurrency(suppliers.reduce((s, sup) => s + sup.totalPurchases, 0))}
          </h3>
          <span className="text-xs text-emerald-700 font-bold">Recorded via invoice logs</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Total Outstanding Balance</p>
          <h3 className="text-2xl font-black text-rose-700 mt-1">
            {formatCurrency(totalOutstanding)}
          </h3>
          <span className="text-xs text-rose-600 font-medium">Pending credit settlements</span>
        </div>
      </div>

      {/* Suppliers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
            Approved Vendor Directory
          </h3>
          <span className="text-xs text-slate-400 font-medium">Auto-synced with raw ingredient restocks</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase text-[10px] font-bold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Supplier Name</th>
                <th className="px-4 py-3">Category & Line</th>
                <th className="px-4 py-3">Contact Person & Phone</th>
                <th className="px-4 py-3">Products Supplied</th>
                <th className="px-4 py-3 font-bold">Total Purchases</th>
                <th className="px-4 py-3 font-bold">Outstanding</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredSuppliers.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-bold text-slate-900">{s.name}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[10px]">
                      {s.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{s.contactPerson}</p>
                    <p className="text-[11px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" /> {s.phone}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {s.productsSupplied.map((p, idx) => (
                        <span key={idx} className="bg-amber-50 text-amber-900 px-1.5 py-0.2 rounded text-[10px] font-medium border border-amber-200">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {formatCurrency(s.totalPurchases)}
                  </td>
                  <td className="px-4 py-3 font-black">
                    {s.outstandingBalance > 0 ? (
                      <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                        {formatCurrency(s.outstandingBalance)}
                      </span>
                    ) : (
                      <span className="text-emerald-700 font-bold">Settled (₹0)</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => {
                        setSelectedSupplier(s);
                        setPayAmount(s.outstandingBalance);
                        setIsPayModalOpen(true);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold text-[11px] transition"
                    >
                      Settle Balance
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Supplier Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">Add Approved Restaurant Supplier</h3>

            <form onSubmit={handleAddSupplier} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company / Vendor Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Heritage Dairy Supply Co."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Person</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Reddy"
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9876543210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Supply Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value="Meat & Poultry">Meat & Poultry (Chicken / Mutton)</option>
                  <option value="Dairy & Creams">Dairy & Creams (Paneer / Butter / Milk)</option>
                  <option value="Grains & Cooking Oils">Grains & Cooking Oils (Rice / Ghee)</option>
                  <option value="Fresh Mandi Produce">Fresh Mandi Produce (Vegetables)</option>
                  <option value="Packaging & Handi Boxes">Packaging & Handi Boxes</option>
                  <option value="Spices & Herbs">Spices & Herbs</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Products Supplied (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Paneer, Butter, Fresh Cream"
                  value={productsInput}
                  onChange={(e) => setProductsInput(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm"
                >
                  Save Supplier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {isPayModalOpen && selectedSupplier && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Record Vendor Settlement</h3>
            <p className="text-xs text-slate-500">
              Supplier: <strong className="text-slate-900">{selectedSupplier.name}</strong>
            </p>

            <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Outstanding:</span>
                <span className="font-bold text-rose-700">{formatCurrency(selectedSupplier.outstandingBalance)}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Disbursement Amount (₹)</label>
              <input
                type="number"
                value={payAmount}
                onChange={(e) => setPayAmount(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsPayModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleRecordPayment}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
              >
                Record Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
