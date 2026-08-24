import React from 'react';
import { OrderStatus, TableStatus, PaymentStatus } from '../../types';

interface StatusBadgeProps {
  status: OrderStatus | TableStatus | PaymentStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-semibold';

  const configMap: Record<string, { label: string; bg: string; text: string; dot: string; pulse?: boolean }> = {
    // Order statuses
    NEW: { label: 'New Order', bg: 'bg-blue-50 text-blue-700 border-blue-200', text: 'text-blue-700', dot: 'bg-blue-500', pulse: true },
    ACCEPTED: { label: 'Accepted', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', text: 'text-indigo-700', dot: 'bg-indigo-500' },
    PREPARING: { label: 'Preparing', bg: 'bg-amber-50 text-amber-800 border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500', pulse: true },
    READY: { label: 'Ready to Serve', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500', pulse: true },
    SERVED: { label: 'Served', bg: 'bg-teal-50 text-teal-800 border-teal-200', text: 'text-teal-700', dot: 'bg-teal-500' },
    COMPLETED: { label: 'Completed', bg: 'bg-slate-100 text-slate-700 border-slate-200', text: 'text-slate-600', dot: 'bg-slate-400' },
    CANCELLED: { label: 'Cancelled', bg: 'bg-red-50 text-red-700 border-red-200', text: 'text-red-700', dot: 'bg-red-500' },

    // Table statuses
    AVAILABLE: { label: 'Available', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    OCCUPIED: { label: 'Occupied', bg: 'bg-sky-50 text-sky-800 border-sky-200', text: 'text-sky-700', dot: 'bg-sky-500' },
    ORDERING: { label: 'Ordering', bg: 'bg-purple-50 text-purple-800 border-purple-200', text: 'text-purple-700', dot: 'bg-purple-500', pulse: true },
    BILL_REQUESTED: { label: 'Bill Requested', bg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold', text: 'text-amber-800', dot: 'bg-amber-600', pulse: true },
    PAYMENT_PENDING: { label: 'Payment Due', bg: 'bg-orange-50 text-orange-800 border-orange-200', text: 'text-orange-700', dot: 'bg-orange-500' },

    // Payment statuses
    UNPAID: { label: 'Unpaid', bg: 'bg-rose-50 text-rose-700 border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500' },
    PAID: { label: 'Paid', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-600' },
    REFUNDED: { label: 'Refunded', bg: 'bg-zinc-100 text-zinc-700 border-zinc-200', text: 'text-zinc-600', dot: 'bg-zinc-400' },
  };

  const item = configMap[status] || {
    label: status,
    bg: 'bg-gray-100 text-gray-700 border-gray-200',
    text: 'text-gray-700',
    dot: 'bg-gray-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${item.bg} ${sizeClass} tracking-wide transition-all`}
    >
      <span className="relative flex h-2 w-2">
        {item.pulse && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${item.dot} opacity-75`} />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${item.dot}`} />
      </span>
      <span>{item.label}</span>
    </span>
  );
};
