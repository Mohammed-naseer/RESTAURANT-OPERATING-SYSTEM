import React from 'react';
import { 
  ChefHat, 
  Clock, 
  Flame, 
  CheckCircle2, 
  AlertTriangle, 
  Volume2, 
  VolumeX, 
  Utensils,
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { FoodTypeBadge } from '../../components/common/FoodTypeBadge';
import { getElapsedTimeMinutes, formatDateTime } from '../../utils';

export const KitchenKDSPage: React.FC = () => {
  const { orders, updateOrderStatus, updateOrderItemStatus, soundEnabled, setSoundEnabled } = useRestaurantStore();

  // Active kitchen tickets: NEW, ACCEPTED, PREPARING, READY
  const kitchenOrders = orders
    .filter((o) => ['NEW', 'ACCEPTED', 'PREPARING', 'READY'].includes(o.status))
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="h-[calc(100vh-7rem)] flex flex-col space-y-4">
      {/* KDS Header bar */}
      <div className="bg-surface-900 text-white px-5 py-3 rounded-xl border border-surface-800 flex items-center justify-between shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-wide">Kitchen Display System (KDS)</h1>
              <span className="bg-brand-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full">
                {kitchenOrders.length} Active Tickets
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Tablet & Station Optimized High-Contrast Workflow</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              soundEnabled
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-surface-800 text-slate-400 border-surface-700 hover:bg-surface-700'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{soundEnabled ? 'Buzzer On' : 'Muted'}</span>
          </button>

          <button
            onClick={handleFullscreen}
            className="p-2 rounded-lg bg-surface-800 hover:bg-surface-700 text-slate-300 border border-surface-700 transition"
            title="Toggle Fullscreen for Kitchen Tablet"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tickets Grid */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {kitchenOrders.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center bg-white dark:bg-surface-900 rounded-2xl border border-slate-200 dark:border-surface-800 text-center p-8">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-3" />
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Kitchen is All Caught Up!</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-sm">
              No pending food orders at this moment. New incoming orders from QR and POS will chime here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 pb-4">
            {kitchenOrders.map((ord) => {
              const elapsedMinutes = getElapsedTimeMinutes(ord.createdAt);
              const isDanger = elapsedMinutes >= 20;
              const isWarning = elapsedMinutes >= 10 && elapsedMinutes < 20;

              return (
                <div
                  key={ord.id}
                  className={`flex flex-col justify-between rounded-xl overflow-hidden border-2 shadow-lg transition duration-200 ${
                    ord.status === 'READY'
                      ? 'bg-emerald-950/20 border-emerald-500 text-emerald-100'
                      : isDanger
                      ? 'bg-rose-950/20 border-rose-600 animate-pulse-slow'
                      : isWarning
                      ? 'bg-amber-950/20 border-amber-500'
                      : 'bg-surface-900 border-surface-700'
                  }`}
                >
                  {/* Ticket Header */}
                  <div
                    className={`p-3.5 flex items-center justify-between text-white border-b ${
                      ord.status === 'READY'
                        ? 'bg-emerald-800 border-emerald-700'
                        : isDanger
                        ? 'bg-rose-700 border-rose-600'
                        : isWarning
                        ? 'bg-amber-700 border-amber-600'
                        : 'bg-surface-800 border-surface-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-lg">{ord.orderNumber}</span>
                        <span className="bg-black/30 font-bold px-2 py-0.5 rounded text-xs">
                          {ord.tableName || ord.orderType}
                        </span>
                      </div>
                      <span className="text-[10px] text-white/80">Placed {formatDateTime(ord.createdAt)}</span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-lg font-mono font-bold text-sm">
                      <Clock className="w-4 h-4 text-amber-300" />
                      <span>{elapsedMinutes}m</span>
                    </div>
                  </div>

                  {/* Special Cooking Note Alert */}
                  {ord.specialNotes && (
                    <div className="bg-amber-500/20 border-b border-amber-500/30 px-3.5 py-2 text-xs font-semibold text-amber-300 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Special: {ord.specialNotes}</span>
                    </div>
                  )}

                  {/* Items List */}
                  <div className="p-4 space-y-2.5 flex-1 overflow-y-auto max-h-72">
                    {ord.items.map((it) => (
                      <div
                        key={it.id}
                        onClick={() => {
                          const nextItemStatus = it.status === 'READY' ? 'PREPARING' : 'READY';
                          updateOrderItemStatus(ord.id, it.id, nextItemStatus);
                        }}
                        className={`p-2.5 rounded-lg border transition cursor-pointer flex items-start justify-between gap-2 ${
                          it.status === 'READY'
                            ? 'bg-emerald-900/40 border-emerald-600/60 line-through opacity-75'
                            : 'bg-surface-800/80 hover:bg-surface-800 border-surface-700'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <FoodTypeBadge type={it.foodType} size="sm" />
                          <div>
                            <p className="font-bold text-sm text-white">
                              <span className="text-amber-400 mr-1.5 font-black text-base">{it.quantity}×</span>
                              {it.name}
                            </p>
                            {it.selectedVariant && (
                              <p className="text-xs text-slate-300 font-medium">Size: {it.selectedVariant.name}</p>
                            )}
                            {it.selectedAddons && it.selectedAddons.length > 0 && (
                              <p className="text-[11px] text-amber-300">
                                + {it.selectedAddons.map((a) => a.name).join(', ')}
                              </p>
                            )}
                            {it.specialInstructions && (
                              <p className="text-[11px] text-orange-400 italic">"{it.specialInstructions}"</p>
                            )}
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                            it.status === 'READY'
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-surface-700 text-slate-300'
                          }`}
                        >
                          {it.status === 'READY' ? 'Done' : 'Cook'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* KDS Action Footer */}
                  <div className="p-3 bg-surface-950/80 border-t border-surface-800 flex items-center gap-2">
                    {ord.status === 'NEW' && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'ACCEPTED')}
                        className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition"
                      >
                        Accept Ticket
                      </button>
                    )}

                    {(ord.status === 'ACCEPTED' || ord.status === 'NEW') && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'PREPARING')}
                        className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition"
                      >
                        <Flame className="w-4 h-4" />
                        Start Cooking
                      </button>
                    )}

                    {ord.status === 'PREPARING' && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'READY')}
                        className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/50 transition"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Mark All Ready
                      </button>
                    )}

                    {ord.status === 'READY' && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'SERVED')}
                        className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition"
                      >
                        <ArrowRight className="w-4 h-4" />
                        Handed to Waiter
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
