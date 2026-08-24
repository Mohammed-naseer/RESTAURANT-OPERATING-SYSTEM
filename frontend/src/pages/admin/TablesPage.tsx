import React, { useState } from 'react';
import { 
  Grid3X3, 
  Users, 
  Clock, 
  Receipt, 
  ArrowRightLeft, 
  Plus, 
  CheckCircle, 
  AlertCircle,
  Sparkles,
  QrCode
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Table, TableStatus } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatCurrency, getElapsedTimeMinutes } from '../../utils';

export const TablesPage: React.FC = () => {
  const { tables, orders, updateTableStatus, transferTable, requestBillForTable } = useRestaurantStore();
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [transferTargetId, setTransferTargetId] = useState<string>('');
  const [showTransferModal, setShowTransferModal] = useState(false);
  const navigate = useNavigate();

  const sections = ['ALL', 'Main Hall', 'AC Dining', 'Family Section', 'Outdoor Terrace'];

  const filteredTables = tables.filter(
    (t) => selectedSection === 'ALL' || t.section === selectedSection
  );

  const getTableActiveOrder = (table: Table) => {
    if (!table.currentOrderId) return null;
    return orders.find((o) => o.id === table.currentOrderId);
  };

  const availableTargetTables = tables.filter(
    (t) => t.status === 'AVAILABLE' && t.id !== selectedTable?.id
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Restaurant Floor & Table Map</h1>
          <p className="text-xs text-slate-500">Live section occupancy, table timers, split/transfer, and billing status</p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-100 dark:bg-surface-800 p-1 rounded-xl">
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedSection === sec
                  ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table Grid + Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Floor Grid (2 Cols) */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredTables.map((tbl) => {
            const activeOrder = getTableActiveOrder(tbl);
            const elapsed = tbl.openedAt ? getElapsedTimeMinutes(tbl.openedAt) : 0;
            const isBillReq = tbl.status === 'BILL_REQUESTED';

            return (
              <div
                key={tbl.id}
                onClick={() => setSelectedTable(tbl)}
                className={`p-4 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between h-44 hover:shadow-lg relative overflow-hidden ${
                  selectedTable?.id === tbl.id
                    ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-50/10'
                    : isBillReq
                    ? 'border-amber-400 bg-amber-500/10 animate-pulse-slow'
                    : tbl.status === 'AVAILABLE'
                    ? 'border-slate-200 dark:border-surface-700 bg-white dark:bg-surface-800 hover:border-brand-300'
                    : 'border-slate-300 dark:border-surface-600 bg-slate-50 dark:bg-surface-800/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-black text-base text-slate-900 dark:text-white leading-tight">
                        {tbl.name}
                      </h3>
                      <p className="text-[10px] text-slate-400">{tbl.section}</p>
                    </div>

                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100 dark:bg-surface-700 px-1.5 py-0.5 rounded-md">
                      <Users className="w-3 h-3" />
                      {tbl.capacity}
                    </span>
                  </div>

                  <div className="mt-2">
                    <StatusBadge status={tbl.status} size="sm" />
                  </div>
                </div>

                {/* Bottom Active Order Info */}
                <div className="pt-2 border-t border-slate-100 dark:border-surface-700 text-xs">
                  {activeOrder ? (
                    <div className="space-y-0.5">
                      <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white">
                        <span>{formatCurrency(activeOrder.total)}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{elapsed}m</span>
                      </div>
                      <p className="text-[10px] text-slate-500 truncate">
                        {activeOrder.items.length} dishes • {activeOrder.customerName}
                      </p>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Ready to Seat</span>
                      <span className="text-emerald-600 font-bold">Open</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Table Management Drawer */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle h-fit sticky top-4">
          {selectedTable ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-surface-700">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                      {selectedTable.name}
                    </h3>
                    <StatusBadge status={selectedTable.status} size="sm" />
                  </div>
                  <p className="text-xs text-slate-500">{selectedTable.section} • Capacity {selectedTable.capacity} Guests</p>
                </div>

                {/* Customer QR View Direct link */}
                <button
                  onClick={() => navigate(`/order/${selectedTable.id}`)}
                  title="Open Customer QR view for this table"
                  className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 text-xs font-semibold flex items-center gap-1"
                >
                  <QrCode className="w-4 h-4" />
                  <span>QR Order</span>
                </button>
              </div>

              {/* Table Operational Info */}
              {(() => {
                const activeOrder = getTableActiveOrder(selectedTable);
                return activeOrder ? (
                  <div className="space-y-4">
                    <div className="p-3 bg-slate-50 dark:bg-surface-700/40 rounded-xl space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Active Order:</span>
                        <span className="font-bold text-brand-600">{activeOrder.orderNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Guest:</span>
                        <span className="font-semibold text-slate-800 dark:text-white">{activeOrder.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Seated Duration:</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {selectedTable.openedAt ? `${getElapsedTimeMinutes(selectedTable.openedAt)} minutes` : 'Just seated'}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-surface-600 font-bold text-slate-900 dark:text-white">
                        <span>Current Bill:</span>
                        <span className="text-sm text-brand-600">{formatCurrency(activeOrder.total)}</span>
                      </div>
                    </div>

                    {/* Dishes summary */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Items on Table
                      </h4>
                      <div className="space-y-1.5 max-h-48 overflow-y-auto">
                        {activeOrder.items.map((it) => (
                          <div key={it.id} className="p-2 rounded bg-slate-50 dark:bg-surface-700/30 text-xs flex justify-between">
                            <span>
                              {it.quantity}× {it.name}
                            </span>
                            <span className="font-semibold">{formatCurrency(it.price * it.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Operational Action Buttons */}
                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-surface-700">
                      <button
                        onClick={() => navigate('/admin/billing')}
                        className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition"
                      >
                        <Receipt className="w-4 h-4" />
                        Open POS & Settle Bill
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setShowTransferModal(true)}
                          className="py-2 bg-slate-100 hover:bg-slate-200 dark:bg-surface-700 dark:hover:bg-surface-600 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          Transfer Table
                        </button>

                        <button
                          onClick={() => requestBillForTable(selectedTable.id)}
                          className="py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold text-xs rounded-xl transition"
                        >
                          Request Bill
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 py-4 text-center">
                    <p className="text-xs text-slate-500">Table is currently empty and sanitized.</p>
                    <button
                      onClick={() => navigate(`/order/${selectedTable.id}`)}
                      className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <Plus className="w-4 h-4" />
                      Take New Order on {selectedTable.name}
                    </button>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              <Grid3X3 className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-semibold">Select any table from the floor map to manage seating, transfer orders, or view bill totals.</p>
            </div>
          )}
        </div>
      </div>

      {/* Transfer Table Modal */}
      {showTransferModal && selectedTable && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-surface-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Transfer from {selectedTable.name}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Select an available destination table to shift all running orders and kitchen tickets.
            </p>

            <select
              value={transferTargetId}
              onChange={(e) => setTransferTargetId(e.target.value)}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white mb-6"
            >
              <option value="">Select Destination Table...</option>
              {availableTargetTables.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.section} - {t.capacity} Guests)
                </option>
              ))}
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowTransferModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                disabled={!transferTargetId}
                onClick={() => {
                  transferTable(selectedTable.id, transferTargetId);
                  setShowTransferModal(false);
                  setSelectedTable(null);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white disabled:opacity-50"
              >
                Complete Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
