import React, { useState } from 'react';
import { 
  Boxes, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  TrendingDown, 
  PieChart, 
  Scale, 
  CheckCircle2,
  Package,
  Layers
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { Ingredient, WastageLog } from '../../types';
import { formatCurrency } from '../../utils';

export const InventoryPage: React.FC = () => {
  const { ingredients, wastageLogs, updateIngredientStock, adjustIngredientStock, logWastage, menuItems } = useRestaurantStore();
  const [activeTab, setActiveTab] = useState<'STOCK' | 'RECIPES' | 'WASTAGE'>('STOCK');
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [adjustmentDelta, setAdjustmentDelta] = useState<number>(5);

  // Wastage form state
  const [wasteForm, setWasteForm] = useState({
    ingredientId: ingredients[0]?.id || '',
    quantity: 1,
    reason: 'PREP_ERROR' as const,
    reportedBy: 'Chef Farhan'
  });

  const lowStockItems = ingredients.filter((i) => i.currentStock <= i.minThreshold);

  // Recipe costing example: Chicken Biryani & Butter Chicken
  const recipeDishes = menuItems.filter((m) => m.recipe && m.recipe.length > 0);

  const handleLogWastageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetIng = ingredients.find((i) => i.id === wasteForm.ingredientId);
    if (!targetIng) return;

    logWastage({
      ingredientId: targetIng.id,
      ingredientName: targetIng.name,
      quantity: Number(wasteForm.quantity),
      unit: targetIng.unit,
      cost: Math.round(Number(wasteForm.quantity) * targetIng.costPerUnit),
      reason: wasteForm.reason,
      reportedBy: wasteForm.reportedBy
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Inventory Management & Recipe Costing</h1>
          <p className="text-xs text-slate-500">Live ingredient stocks, automated recipe cost breakdown, and kitchen wastage tracking</p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-surface-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('STOCK')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'STOCK'
                ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Live Ingredients ({ingredients.length})
          </button>
          <button
            onClick={() => setActiveTab('RECIPES')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'RECIPES'
                ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Recipe Cost Engine
          </button>
          <button
            onClick={() => setActiveTab('WASTAGE')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'WASTAGE'
                ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Wastage Logs ({wastageLogs.length})
          </button>
        </div>
      </div>

      {/* Low Stock Banner Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-400/40 rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300">
                Low Inventory Alert: {lowStockItems.length} Ingredients below minimum threshold
              </h4>
              <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                {lowStockItems.map((i) => `${i.name} (${i.currentStock} ${i.unit})`).join(', ')}
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('STOCK')}
            className="text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline shrink-0"
          >
            Restock Now
          </button>
        </div>
      )}

      {/* TAB 1: LIVE INGREDIENTS STOCK */}
      {activeTab === 'STOCK' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-surface-800 rounded-xl border border-slate-200/80 dark:border-surface-700 shadow-subtle overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-surface-700 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Raw Material Inventory</h3>
              <span className="text-xs text-slate-500">Auto-deducted per order placed</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-surface-700/50 text-slate-500 uppercase text-[10px] font-semibold border-b border-slate-100 dark:border-surface-700">
                  <tr>
                    <th className="px-4 py-3">Ingredient</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Current Stock</th>
                    <th className="px-4 py-3">Min Threshold</th>
                    <th className="px-4 py-3">Cost / Unit</th>
                    <th className="px-4 py-3 text-right">Quick Restock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-surface-700">
                  {ingredients.map((ing) => {
                    const isLow = ing.currentStock <= ing.minThreshold;
                    return (
                      <tr key={ing.id} className="hover:bg-slate-50/50 dark:hover:bg-surface-700/30">
                        <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                          {ing.name}
                        </td>
                        <td className="px-4 py-3 text-slate-500 text-[11px]">{ing.category}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`font-bold ${
                              isLow ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {ing.currentStock} {ing.unit}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-400">
                          {ing.minThreshold} {ing.unit}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300 font-medium">
                          ₹{ing.costPerUnit} / {ing.unit}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => adjustIngredientStock(ing.id, -1)}
                              className="px-2 py-1 rounded bg-slate-100 dark:bg-surface-700 hover:bg-slate-200 font-bold"
                            >
                              -1
                            </button>
                            <button
                              onClick={() => adjustIngredientStock(ing.id, 5)}
                              className="px-2.5 py-1 rounded bg-brand-50 text-brand-700 border border-brand-200 hover:bg-brand-100 font-bold"
                            >
                              +5 {ing.unit}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Wastage Logger Widget */}
          <div className="bg-white dark:bg-surface-800 rounded-xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle h-fit">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-rose-500" /> Log Ingredient Wastage
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Recording spoiled or prep wastage immediately updates stock and AI cost diagnostics.
            </p>

            <form onSubmit={handleLogWastageSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Ingredient</label>
                <select
                  value={wasteForm.ingredientId}
                  onChange={(e) => setWasteForm({ ...wasteForm, ingredientId: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                >
                  {ingredients.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name} ({i.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Quantity Lost</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={wasteForm.quantity}
                  onChange={(e) => setWasteForm({ ...wasteForm, quantity: Number(e.target.value) })}
                  className="w-full p-2 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Reason</label>
                <select
                  value={wasteForm.reason}
                  onChange={(e) => setWasteForm({ ...wasteForm, reason: e.target.value as any })}
                  className="w-full p-2 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                >
                  <option value="PREP_ERROR">Prep / Cooking Overheat Error</option>
                  <option value="SPOILED">Spoiled / Damaged on Arrival</option>
                  <option value="EXPIRED">Passed Expiration Date</option>
                  <option value="LEFTOVER">Excess Shift Leftover Unusable</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg shadow-sm transition"
              >
                Log Wastage & Deduct Stock
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: RECIPE COSTING ENGINE */}
      {activeTab === 'RECIPES' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-surface-900 to-brand-950 p-6 rounded-2xl text-white border border-surface-700">
            <h2 className="text-lg font-bold">Recipe Yield & Unit Contribution Margin Engine</h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Understand exact ingredient costs per dish portion. Formula: Contribution = Selling Price - Raw Ingredient Cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Example 1: Chicken Biryani Single */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">High Volume Anchor</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Chicken Biryani Single Portion</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Selling Price</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">₹180</p>
                </div>
              </div>

              {/* Ingredients cost breakdown table */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-surface-700 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Long Grain Basmati (0.25 kg @ ₹100/kg)</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹25.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Fresh Chicken (0.25 kg @ ₹180/kg)</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹45.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Desi Ghee & Sunflower Oil (0.04 L)</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹6.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Potli Spices, Saffron & Masala</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹6.00</span>
                </div>
              </div>

              {/* Total Card */}
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">Total Food Cost: ₹82.00</p>
                  <p className="text-xs text-slate-500">Food Cost Percentage: 45.5%</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">Net Contribution</p>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">+₹98.00</p>
                </div>
              </div>
            </div>

            {/* Example 2: Butter Chicken */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">Premium Gravy</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Butter Chicken Makhani</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Selling Price</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">₹300</p>
                </div>
              </div>

              {/* Ingredients cost breakdown table */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-surface-700 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Marinated Chicken Tikka (0.3 kg)</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹55.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Amul Butter & Malai Fresh Cream</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹35.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Makhani Tomato-Cashew Puree Base</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹28.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-surface-700/50">
                  <span className="text-slate-600 dark:text-slate-300">Kasuri Methi & Garam Masala Herbs</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹12.00</span>
                </div>
              </div>

              {/* Total Card */}
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">Total Food Cost: ₹130.00</p>
                  <p className="text-xs text-slate-500">Food Cost Percentage: 43.3%</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">Net Contribution</p>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">+₹170.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: WASTAGE LOGS */}
      {activeTab === 'WASTAGE' && (
        <div className="bg-white dark:bg-surface-800 rounded-xl border border-slate-200/80 dark:border-surface-700 shadow-subtle overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-surface-700 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Logged Kitchen Wastage</h3>
              <p className="text-xs text-slate-500">Total loss value: {formatCurrency(wastageLogs.reduce((s, w) => s + w.cost, 0))}</p>
            </div>
          </div>

          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-surface-700/50 text-slate-500 uppercase text-[10px] font-semibold">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Ingredient</th>
                <th className="px-4 py-3">Qty Lost</th>
                <th className="px-4 py-3">Estimated Cost Loss</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3">Reported By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-surface-700">
              {wastageLogs.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-slate-400">{w.date}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{w.ingredientName}</td>
                  <td className="px-4 py-3 font-bold text-rose-600">{w.quantity} {w.unit}</td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">₹{w.cost}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                      {w.reason}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{w.reportedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
