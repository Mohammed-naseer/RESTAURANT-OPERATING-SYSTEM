import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Grid3X3, 
  Plus, 
  Receipt, 
  Clock, 
  BellRing, 
  CheckCircle2, 
  LogOut,
  Utensils,
  ChevronRight
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { useAuthStore } from '../../store/authStore';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatCurrency, getElapsedTimeMinutes } from '../../utils';

export const WaiterTerminalPage: React.FC = () => {
  const { tables, orders, requestBillForTable, callWaiterForTable } = useRestaurantStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [billRequestedTable, setBillRequestedTable] = useState<string | null>(null);

  const sections = ['ALL', 'Main Hall', 'AC Dining', 'Family Section', 'Outdoor Terrace'];

  const filteredTables = tables.filter(
    (t) => selectedSection === 'ALL' || t.section === selectedSection
  );

  const activeTables = tables.filter((t) => t.status !== 'AVAILABLE');

  const handleRequestBill = (tableId: string, tableName: string) => {
    requestBillForTable(tableId);
    setBillRequestedTable(tableName);
    setTimeout(() => setBillRequestedTable(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-12">
      {/* Top Header */}
      <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-md">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black text-white tracking-wide">Floor Waiter Terminal</h1>
            <p className="text-[11px] text-blue-400 font-semibold">{user?.name || 'Sameer (Captain)'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs bg-slate-800 text-slate-300 font-bold px-2.5 py-1 rounded-lg border border-slate-700">
            {activeTables.length} Active Tables
          </span>

          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
        {/* Flash Alert */}
        {billRequestedTable && (
          <div className="p-3 bg-amber-500/20 border border-amber-500 text-amber-300 text-xs font-bold rounded-xl flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Bill printed and requested for {billRequestedTable}! Cashier POS notified.</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                selectedSection === sec
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        {/* Tables Floor Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {filteredTables.map((tbl) => {
            const activeOrder = tbl.currentOrderId ? orders.find((o) => o.id === tbl.currentOrderId) : null;
            const elapsed = tbl.openedAt ? getElapsedTimeMinutes(tbl.openedAt) : 0;
            const isBillReq = tbl.status === 'BILL_REQUESTED';
            const isOcc = tbl.status !== 'AVAILABLE';

            return (
              <div
                key={tbl.id}
                className={`p-4 rounded-2xl border-2 transition flex flex-col justify-between h-48 ${
                  isBillReq
                    ? 'bg-amber-950/30 border-amber-400'
                    : isOcc
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-black text-lg text-white">{tbl.name}</h3>
                      <p className="text-[10px] text-slate-400">{tbl.section}</p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                      {tbl.capacity}p
                    </span>
                  </div>

                  <div className="mt-2">
                    <StatusBadge status={tbl.status} size="sm" />
                  </div>
                </div>

                {/* Table Order Summary & Actions */}
                <div className="pt-2 border-t border-slate-800 space-y-2">
                  {activeOrder ? (
                    <div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-black text-white">{formatCurrency(activeOrder.total)}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                          <Clock className="w-3 h-3" /> {elapsed}m
                        </span>
                      </div>
                      <div className="flex gap-1.5 mt-2">
                        <button
                          onClick={() => navigate(`/order/${tbl.id}`)}
                          className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg transition"
                        >
                          + Add Dishes
                        </button>
                        <button
                          onClick={() => handleRequestBill(tbl.id, tbl.name)}
                          className="px-2 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-[11px] rounded-lg transition"
                          title="Request Table Bill"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => navigate(`/order/${tbl.id}`)}
                      className="w-full py-2 bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition border border-slate-700"
                    >
                      <Plus className="w-3.5 h-3.5" /> Take Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
