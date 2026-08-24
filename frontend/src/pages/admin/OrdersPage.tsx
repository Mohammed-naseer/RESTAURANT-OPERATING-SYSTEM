import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  Utensils, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  ChevronRight,
  Eye,
  Trash2
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Order, OrderStatus, OrderType } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { FoodTypeBadge } from '../../components/common/FoodTypeBadge';
import { formatCurrency, formatDateTime, getElapsedTimeMinutes } from '../../utils';

export const OrdersPage: React.FC = () => {
  const { orders, updateOrderStatus, cancelOrder, modifyOrderItems, menuItems } = useRestaurantStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isEditingItems, setIsEditingItems] = useState(false);
  const [cancelModalOrder, setCancelModalOrder] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState('Customer changed mind');

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (o.tableName && o.tableName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (o.customerName && o.customerName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
    const matchesType = typeFilter === 'ALL' || o.orderType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const statuses: { label: string; value: string; count: number }[] = [
    { label: 'All Orders', value: 'ALL', count: orders.length },
    { label: 'New', value: 'NEW', count: orders.filter((o) => o.status === 'NEW').length },
    { label: 'Accepted', value: 'ACCEPTED', count: orders.filter((o) => o.status === 'ACCEPTED').length },
    { label: 'Preparing', value: 'PREPARING', count: orders.filter((o) => o.status === 'PREPARING').length },
    { label: 'Ready', value: 'READY', count: orders.filter((o) => o.status === 'READY').length },
    { label: 'Served', value: 'SERVED', count: orders.filter((o) => o.status === 'SERVED').length },
    { label: 'Completed', value: 'COMPLETED', count: orders.filter((o) => o.status === 'COMPLETED').length },
    { label: 'Cancelled', value: 'CANCELLED', count: orders.filter((o) => o.status === 'CANCELLED').length },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Order Management Operations</h1>
          <p className="text-xs text-slate-500">Track, modify, prioritize, and process dine-in and takeaway tickets</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search order #, table, customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs bg-white dark:bg-surface-800 border border-slate-200 dark:border-surface-700 rounded-lg text-slate-900 dark:text-white w-64 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {statuses.map((s) => (
          <button
            key={s.value}
            onClick={() => setStatusFilter(s.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
              statusFilter === s.value
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-surface-700 hover:bg-slate-50'
            }`}
          >
            <span>{s.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === s.value ? 'bg-brand-700 text-white' : 'bg-slate-100 dark:bg-surface-700 text-slate-500'
              }`}
            >
              {s.count}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Grid / Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Orders List (2 Cols) */}
        <div className="lg:col-span-2 space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="bg-white dark:bg-surface-800 rounded-xl p-12 text-center border border-slate-200 dark:border-surface-700">
              <Utensils className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">No Orders Found</h3>
              <p className="text-xs text-slate-400 mt-1">Orders matching this filter will appear here in real-time.</p>
            </div>
          ) : (
            filteredOrders.map((ord) => {
              const elapsed = getElapsedTimeMinutes(ord.createdAt);
              const isUrgent = elapsed > 20 && ord.status !== 'COMPLETED' && ord.status !== 'CANCELLED';

              return (
                <div
                  key={ord.id}
                  onClick={() => setSelectedOrder(ord)}
                  className={`bg-white dark:bg-surface-800 rounded-xl p-4 border transition cursor-pointer hover:shadow-md ${
                    selectedOrder?.id === ord.id
                      ? 'border-brand-500 ring-2 ring-brand-500/20'
                      : isUrgent
                      ? 'border-rose-300 bg-rose-50/20 dark:bg-rose-950/10'
                      : 'border-slate-200/80 dark:border-surface-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-sm text-brand-600">{ord.orderNumber}</span>
                      <span className="font-semibold text-xs text-slate-800 dark:text-white px-2 py-0.5 rounded bg-slate-100 dark:bg-surface-700">
                        {ord.tableName || ord.orderType}
                      </span>
                      <StatusBadge status={ord.status} size="sm" />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span className={isUrgent ? 'text-rose-600 font-bold' : ''}>{elapsed}m ago</span>
                    </div>
                  </div>

                  {/* Customer and items snapshot */}
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <div className="text-slate-500">
                      Guest: <span className="font-medium text-slate-700 dark:text-slate-200">{ord.customerName}</span>
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {formatCurrency(ord.total)}
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                    {ord.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                  </div>

                  {ord.specialNotes && (
                    <div className="mt-2 text-[11px] bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 px-2 py-1 rounded border border-amber-200/60">
                      Note: {ord.specialNotes}
                    </div>
                  )}

                  {/* Action row */}
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-surface-700 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {ord.status === 'NEW' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(ord.id, 'ACCEPTED');
                          }}
                          className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs"
                        >
                          Accept Order
                        </button>
                      )}
                      {ord.status === 'ACCEPTED' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(ord.id, 'PREPARING');
                          }}
                          className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs"
                        >
                          Send to Kitchen
                        </button>
                      )}
                      {ord.status === 'PREPARING' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(ord.id, 'READY');
                          }}
                          className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
                        >
                          Mark Ready
                        </button>
                      )}
                      {ord.status === 'READY' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(ord.id, 'SERVED');
                          }}
                          className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs"
                        >
                          Mark Served
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {ord.status !== 'COMPLETED' && ord.status !== 'CANCELLED' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCancelModalOrder(ord);
                          }}
                          className="text-xs text-rose-600 hover:text-rose-700 font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                      <span className="text-xs text-slate-400 flex items-center gap-0.5">
                        Details <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Order Detailed Drawer (1 Col) */}
        <div className="bg-white dark:bg-surface-800 rounded-xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle h-fit sticky top-4">
          {selectedOrder ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-surface-700">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      {selectedOrder.orderNumber}
                    </h3>
                    <StatusBadge status={selectedOrder.status} size="sm" />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedOrder.tableName || selectedOrder.orderType} • Placed {formatDateTime(selectedOrder.createdAt)}
                  </p>
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-slate-50 dark:bg-surface-700/40 p-3 rounded-lg text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer:</span>
                  <span className="font-semibold text-slate-800 dark:text-white">{selectedOrder.customerName}</span>
                </div>
                {selectedOrder.customerPhone && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{selectedOrder.customerPhone}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">Order Type:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{selectedOrder.orderType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment:</span>
                  <span className="font-semibold text-slate-800 dark:text-white">{selectedOrder.paymentStatus}</span>
                </div>
              </div>

              {/* Items List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Ordered Dishes ({selectedOrder.items.length})
                  </h4>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {selectedOrder.items.map((it) => (
                    <div key={it.id} className="p-2 rounded-lg bg-slate-50 dark:bg-surface-700/30 text-xs flex justify-between items-start">
                      <div className="flex items-start gap-2">
                        <FoodTypeBadge type={it.foodType} size="sm" />
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-white">
                            {it.name} <span className="text-brand-600 font-bold">× {it.quantity}</span>
                          </p>
                          {it.selectedVariant && (
                            <p className="text-[10px] text-slate-500">Portion: {it.selectedVariant.name}</p>
                          )}
                          {it.specialInstructions && (
                            <p className="text-[10px] text-amber-600">Note: {it.specialInstructions}</p>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {formatCurrency(it.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="pt-3 border-t border-slate-100 dark:border-surface-700 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>GST (5%)</span>
                  <span>{formatCurrency(selectedOrder.tax)}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>- {formatCurrency(selectedOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-surface-700">
                  <span>Total Payable</span>
                  <span className="text-brand-600">{formatCurrency(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Status Update Quick Stepper */}
              <div className="pt-3 border-t border-slate-100 dark:border-surface-700">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Advance Workflow Status
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'PREPARING')}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs"
                  >
                    Preparing
                  </button>
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'READY')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
                  >
                    Ready
                  </button>
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'SERVED')}
                    className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs"
                  >
                    Served
                  </button>
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'COMPLETED')}
                    className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-800 text-white font-semibold text-xs"
                  >
                    Complete
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              <Eye className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-semibold">Select an order from the list to view full breakdown and advance tickets.</p>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Order Modal */}
      {cancelModalOrder && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-surface-700">
            <div className="flex items-center gap-3 text-rose-600 mb-4">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold">Cancel Order {cancelModalOrder.orderNumber}?</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Cancelling will free up the associated table and void ticket prep in the kitchen.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Reason for cancellation
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              >
                <option value="Customer changed mind">Customer changed mind / Left table</option>
                <option value="Item out of stock">Dish item out of stock</option>
                <option value="Duplicate order error">Duplicate punch error</option>
                <option value="Long kitchen wait time">Excessive kitchen wait time</option>
              </select>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setCancelModalOrder(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-surface-700"
              >
                Go Back
              </button>
              <button
                onClick={() => {
                  cancelOrder(cancelModalOrder.id, cancelReason);
                  setCancelModalOrder(null);
                  if (selectedOrder?.id === cancelModalOrder.id) setSelectedOrder(null);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
