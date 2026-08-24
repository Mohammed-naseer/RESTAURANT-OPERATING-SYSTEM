import React, { useState } from 'react';
import { 
  Receipt, 
  CreditCard, 
  Banknote, 
  QrCode, 
  Printer, 
  Percent, 
  Plus, 
  Minus, 
  Trash2, 
  CheckCircle2, 
  Split, 
  Download,
  Share2,
  Utensils
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Order, PaymentMethod, CartItem } from '../../types';
import { RESTAURANT_INFO } from '../../data/menuData';
import { formatCurrency, formatDateTime } from '../../utils';
import confetti from 'canvas-confetti';

export const BillingPage: React.FC = () => {
  const { orders, tables, menuItems, settleOrderPayment, createOrder } = useRestaurantStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    orders.find((o) => o.paymentStatus !== 'PAID')?.id || ''
  );
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [customDiscountAmount, setCustomDiscountAmount] = useState<number>(0);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('UPI');
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [isInvoiceGenerated, setIsInvoiceGenerated] = useState(false);
  const [splitCount, setSplitCount] = useState(2);
  const [showSplitModal, setShowSplitModal] = useState(false);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

  // Active unbilled orders
  const unbilledOrders = orders.filter((o) => o.paymentStatus !== 'PAID' && o.status !== 'CANCELLED');

  // Calculations
  const subtotal = selectedOrder ? selectedOrder.subtotal : 0;
  const discount = discountPercent > 0 
    ? Math.round((subtotal * discountPercent) / 100) 
    : customDiscountAmount;
  const tax = Math.round((subtotal - discount) * RESTAURANT_INFO.gstRate * 100) / 100;
  const total = Math.max(0, subtotal - discount + tax);

  const handlePrint = () => {
    window.print();
  };

  const handleSettle = () => {
    if (!selectedOrder) return;
    settleOrderPayment(selectedOrder.id, selectedPaymentMethod, discount);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.85 } });
    setIsInvoiceGenerated(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">POS Billing & Settlement</h1>
          <p className="text-xs text-slate-500">Record cash/UPI/card payments, generate tax invoices, split bills, and print slips</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg">
            {unbilledOrders.length} Bills Pending Settlement
          </span>
        </div>
      </div>

      {/* Main Billing POS Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Tables / Orders Queue (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Pending Table & Walk-in Bills
          </h3>

          <div className="space-y-2 max-h-[calc(100vh-14rem)] overflow-y-auto pr-1 custom-scrollbar">
            {unbilledOrders.length === 0 ? (
              <div className="bg-white dark:bg-surface-800 p-8 rounded-xl text-center border border-slate-200 dark:border-surface-700">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">All Tables Settled</p>
                <p className="text-[11px] text-slate-400 mt-1">No open unbilled orders right now.</p>
              </div>
            ) : (
              unbilledOrders.map((ord) => (
                <div
                  key={ord.id}
                  onClick={() => {
                    setSelectedOrderId(ord.id);
                    setIsInvoiceGenerated(false);
                  }}
                  className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                    selectedOrderId === ord.id
                      ? 'bg-brand-50/20 border-brand-500 ring-2 ring-brand-500/20 shadow-sm'
                      : ord.paymentStatus === 'BILL_REQUESTED'
                      ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-300'
                      : 'bg-white dark:bg-surface-800 border-slate-200 dark:border-surface-700 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-brand-600">{ord.orderNumber}</span>
                      <span className="font-semibold text-xs text-slate-900 dark:text-white">
                        {ord.tableName || ord.orderType}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {ord.customerName} • {ord.items.length} items
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-black text-sm text-slate-900 dark:text-white">
                      {formatCurrency(ord.total)}
                    </p>
                    {ord.paymentStatus === 'BILL_REQUESTED' && (
                      <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-1.5 py-0.2 rounded">
                        Requested
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Interactive POS Terminal & Invoice Preview (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-surface-800 rounded-2xl border border-slate-200/80 dark:border-surface-700 shadow-subtle p-6">
          {selectedOrder ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Order Items & Calculations (7 cols) */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-surface-700">
                  <div>
                    <span className="text-xs font-bold text-brand-600">{selectedOrder.orderNumber}</span>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {selectedOrder.tableName || selectedOrder.orderType}
                    </h2>
                    <p className="text-xs text-slate-400">Guest: {selectedOrder.customerName} ({formatDateTime(selectedOrder.createdAt)})</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowSplitModal(true)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-surface-600 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <Split className="w-3.5 h-3.5" />
                      Split Bill
                    </button>
                  </div>
                </div>

                {/* Items breakdown list */}
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {selectedOrder.items.map((it) => (
                    <div key={it.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-surface-700/40 text-xs flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{it.name}</p>
                        <p className="text-[10px] text-slate-400">
                          {formatCurrency(it.price)} × {it.quantity}
                          {it.selectedVariant && ` (${it.selectedVariant.name})`}
                        </p>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {formatCurrency(it.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Discounts section */}
                <div className="p-3 bg-slate-50 dark:bg-surface-700/40 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <Percent className="w-3.5 h-3.5 text-brand-500" /> Apply Discount
                    </span>
                    <span className="text-xs font-bold text-emerald-600">
                      {discount > 0 ? `- ${formatCurrency(discount)}` : 'No Discount'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 5, 10, 15].map((pct) => (
                      <button
                        key={pct}
                        onClick={() => {
                          setDiscountPercent(pct);
                          setCustomDiscountAmount(0);
                        }}
                        className={`py-1 rounded text-xs font-semibold border transition ${
                          discountPercent === pct && customDiscountAmount === 0
                            ? 'bg-brand-600 text-white border-brand-600'
                            : 'bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-surface-600'
                        }`}
                      >
                        {pct === 0 ? 'None' : `${pct}% Off`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subtotals & Taxes */}
                <div className="space-y-1.5 text-xs pt-2 border-t border-slate-100 dark:border-surface-700">
                  <div className="flex justify-between text-slate-500">
                    <span>Food Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Discount Applied</span>
                      <span>- {formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-500">
                    <span>GST (5% SGST + CGST)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-surface-700">
                    <span>Net Amount Due</span>
                    <span className="text-brand-600">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>

              {/* Settlement Methods & Thermal Bill Preview (5 cols) */}
              <div className="md:col-span-5 bg-slate-50 dark:bg-surface-900/50 p-4 rounded-xl border border-slate-200 dark:border-surface-700 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-3">
                    Payment Method
                  </h4>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <button
                      onClick={() => setSelectedPaymentMethod('UPI')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                        selectedPaymentMethod === 'UPI'
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-300 border-slate-200'
                      }`}
                    >
                      <QrCode className="w-4 h-4" />
                      <span>UPI QR</span>
                    </button>

                    <button
                      onClick={() => setSelectedPaymentMethod('CASH')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                        selectedPaymentMethod === 'CASH'
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-300 border-slate-200'
                      }`}
                    >
                      <Banknote className="w-4 h-4" />
                      <span>Cash</span>
                    </button>

                    <button
                      onClick={() => setSelectedPaymentMethod('CARD')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                        selectedPaymentMethod === 'CARD'
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-300 border-slate-200'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Card POS</span>
                    </button>
                  </div>

                  {selectedPaymentMethod === 'UPI' && (
                    <div className="bg-white dark:bg-surface-800 p-3 rounded-xl border border-slate-200 dark:border-surface-700 text-center mb-4">
                      <div className="w-28 h-28 bg-slate-900 text-white mx-auto rounded-lg flex flex-col items-center justify-center p-2">
                        <QrCode className="w-20 h-20 text-amber-400" />
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-mono">
                        VPA: zaikajung@icici (Amount: ₹{total})
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-surface-700">
                  <button
                    onClick={handleSettle}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20 transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Settle & Mark Paid ({formatCurrency(total)})
                  </button>

                  <button
                    onClick={handlePrint}
                    className="w-full py-2 bg-slate-200 dark:bg-surface-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Thermal Slip
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400">
              <Receipt className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-semibold">Select a table order from the pending list on the left to start billing.</p>
            </div>
          )}
        </div>
      </div>

      {/* Split Bill Modal */}
      {showSplitModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 dark:border-surface-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Split Bill Amount</h3>
            <p className="text-xs text-slate-500 mb-4">Total Amount: {formatCurrency(total)}</p>

            <div className="flex items-center justify-center gap-4 py-4 bg-slate-50 dark:bg-surface-700/40 rounded-xl mb-4">
              <button
                onClick={() => setSplitCount(Math.max(2, splitCount - 1))}
                className="w-8 h-8 rounded-full bg-white dark:bg-surface-600 border flex items-center justify-center text-sm font-bold"
              >
                -
              </button>
              <span className="font-black text-xl text-slate-900 dark:text-white">{splitCount} People</span>
              <button
                onClick={() => setSplitCount(splitCount + 1)}
                className="w-8 h-8 rounded-full bg-white dark:bg-surface-600 border flex items-center justify-center text-sm font-bold"
              >
                +
              </button>
            </div>

            <div className="text-center p-3 bg-brand-50 dark:bg-brand-950/40 rounded-xl border border-brand-200 mb-6">
              <p className="text-xs text-brand-800 dark:text-brand-300">Each Person Pays:</p>
              <p className="text-2xl font-black text-brand-600">{formatCurrency(Math.ceil(total / splitCount))}</p>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowSplitModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowSplitModal(false);
                  handlePrint();
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white"
              >
                Print Split Slips
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
