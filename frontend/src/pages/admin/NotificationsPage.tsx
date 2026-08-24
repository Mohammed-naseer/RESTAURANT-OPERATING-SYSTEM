import React, { useState } from 'react';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Trash2, 
  Clock, 
  Sparkles,
  ShoppingBag,
  Boxes,
  Receipt
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';

export const NotificationsPage: React.FC = () => {
  const { notifications, dismissNotification } = useRestaurantStore();

  const [systemLogs, setSystemLogs] = useState([
    {
      id: 'notif-1',
      category: 'ORDER',
      title: 'New Dine-in Order #ZJ-1044',
      message: 'Table T07 placed order for 2x Chicken 65 Special Biryani, 2x Shawarma',
      time: '4 minutes ago',
      type: 'info'
    },
    {
      id: 'notif-2',
      category: 'INVENTORY',
      title: 'Low Stock Alert: Sunflower Oil',
      message: 'Cooking oil dropped to 3.0 Liters (Threshold: 10 Liters). Restock required.',
      time: '18 minutes ago',
      type: 'alert'
    },
    {
      id: 'notif-3',
      category: 'BILLING',
      title: 'Payment Settled: Order #ZJ-1043',
      message: 'Table T05 bill of ₹1,504 settled via UPI (GPay)',
      time: '24 minutes ago',
      type: 'success'
    },
    {
      id: 'notif-4',
      category: 'AI_INSIGHT',
      title: 'Poultry Cost Shift Detected',
      message: 'Wholesale chicken prices rose 7.8% this week. Review Biryani portion margins.',
      time: '1 hour ago',
      type: 'alert'
    }
  ]);

  const handleClearAll = () => {
    setSystemLogs([]);
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Real-Time Operational Notifications</h1>
          <p className="text-xs text-slate-500">Live feed of kitchen chimes, low inventory triggers, and table payment events</p>
        </div>

        {systemLogs.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </button>
        )}
      </div>

      {/* Notifications Feed */}
      <div className="space-y-3">
        {systemLogs.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400">
            <Bell className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p className="font-bold text-sm text-slate-700">All Caught Up</p>
            <p className="text-xs text-slate-400 mt-0.5">New notifications will appear here in real-time as service progresses.</p>
          </div>
        ) : (
          systemLogs.map((log) => (
            <div
              key={log.id}
              className={`p-4 rounded-xl border transition flex items-start justify-between gap-3 ${
                log.type === 'alert'
                  ? 'bg-amber-50/70 border-amber-200'
                  : log.type === 'success'
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                    log.type === 'alert'
                      ? 'bg-amber-500 text-white'
                      : log.type === 'success'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  {log.category === 'ORDER' ? (
                    <ShoppingBag className="w-4 h-4" />
                  ) : log.category === 'INVENTORY' ? (
                    <Boxes className="w-4 h-4" />
                  ) : log.category === 'BILLING' ? (
                    <Receipt className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {log.category}
                    </span>
                    <span className="text-[10px] text-slate-400">• {log.time}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 mt-0.5">{log.title}</h3>
                  <p className="text-xs text-slate-600 mt-0.5">{log.message}</p>
                </div>
              </div>

              <button
                onClick={() => setSystemLogs(systemLogs.filter((l) => l.id !== log.id))}
                className="text-slate-400 hover:text-slate-600 p-1"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
