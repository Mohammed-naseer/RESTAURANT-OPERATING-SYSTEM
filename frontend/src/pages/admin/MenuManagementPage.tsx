import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Sparkles, 
  DollarSign, 
  Layers,
  Flame,
  ChefHat
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { MenuItem, FoodType } from '../../types';
import { FoodTypeBadge } from '../../components/common/FoodTypeBadge';
import { formatCurrency } from '../../utils';

export const MenuManagementPage: React.FC = () => {
  const { menuItems, categories, addMenuItem, updateMenuItem, deleteMenuItem, toggleItemAvailability } = useRestaurantStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  // Form state
  const [formState, setFormState] = useState<Partial<MenuItem>>({
    name: '',
    category: 'biryani',
    description: '',
    price: 150,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 60
  });

  const filteredItems = menuItems.filter((it) => {
    const matchesCat = selectedCategory === 'ALL' || it.category === selectedCategory;
    const matchesSearch = it.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      it.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSave = () => {
    if (!formState.name || !formState.price) return;

    if (editingItem) {
      updateMenuItem(editingItem.id, formState);
      setEditingItem(null);
    } else {
      const newItem: MenuItem = {
        id: `dish-${Date.now()}`,
        name: formState.name!,
        category: formState.category || 'biryani',
        description: formState.description || '',
        price: Number(formState.price),
        foodType: formState.foodType || 'NON_VEG',
        spiceLevel: formState.spiceLevel || 1,
        isAvailable: formState.isAvailable ?? true,
        prepTimeMinutes: Number(formState.prepTimeMinutes || 15),
        image: formState.image || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
        estimatedCost: Number(formState.estimatedCost || 50)
      };
      addMenuItem(newItem);
    }
    setIsNewModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Menu Engineering & Catalog</h1>
          <p className="text-xs text-slate-500">Configure dishes, real-time recipe margins, 86/availability toggles, and spice levels</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs bg-white dark:bg-surface-800 border border-slate-200 dark:border-surface-700 rounded-lg text-slate-900 dark:text-white w-56"
            />
          </div>

          <button
            onClick={() => {
              setEditingItem(null);
              setFormState({
                name: '',
                category: 'biryani',
                description: '',
                price: 180,
                foodType: 'NON_VEG',
                spiceLevel: 2,
                isAvailable: true,
                prepTimeMinutes: 15,
                image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
                estimatedCost: 75
              });
              setIsNewModalOpen(true);
            }}
            className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            Add New Dish
          </button>
        </div>
      </div>

      {/* Category Pills Scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
            selectedCategory === 'ALL'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
              : 'bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-surface-700'
          }`}
        >
          All Items ({menuItems.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === cat.id
                ? 'bg-brand-600 text-white'
                : 'bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-surface-700 hover:bg-slate-50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Dishes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredItems.map((dish) => {
          const cost = dish.estimatedCost || 50;
          const profit = dish.price - cost;
          const margin = Math.round((profit / dish.price) * 100);

          return (
            <div
              key={dish.id}
              className={`bg-white dark:bg-surface-800 rounded-xl overflow-hidden border transition flex flex-col justify-between hover:shadow-md ${
                !dish.isAvailable
                  ? 'opacity-60 border-rose-200 bg-rose-50/10'
                  : 'border-slate-200/80 dark:border-surface-700'
              }`}
            >
              {/* Image & Badges */}
              <div className="relative h-36 bg-slate-100 dark:bg-surface-900">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm p-1 rounded-md">
                  <FoodTypeBadge type={dish.foodType} size="sm" />
                  {dish.spiceLevel > 0 && (
                    <span className="text-[10px] text-amber-300 flex items-center font-bold">
                      <Flame className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {dish.spiceLevel}
                    </span>
                  )}
                </div>

                {dish.isBestseller && (
                  <span className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
                    Bestseller
                  </span>
                )}

                {/* 86 / Out of stock indicator */}
                {!dish.isAvailable && (
                  <div className="absolute inset-0 bg-slate-950/70 flex items-center justify-center text-white font-bold text-xs">
                    Unavailable (86'd)
                  </div>
                )}
              </div>

              {/* Dish Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {dish.description}
                  </p>
                </div>

                {/* Pricing & Recipe Costing Margin Indicator */}
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-surface-700 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      {formatCurrency(dish.price)}
                    </span>
                    <span className="text-[10px] text-slate-400">Prep: {dish.prepTimeMinutes}m</span>
                  </div>

                  {/* Profit Margin Pill */}
                  <div className="flex items-center justify-between text-[11px] bg-slate-50 dark:bg-surface-700/50 px-2 py-1 rounded">
                    <span className="text-slate-500">Est. Cost: ₹{cost}</span>
                    <span className="font-bold text-emerald-600">{margin}% Margin</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-slate-50/80 dark:bg-surface-900/50 border-t border-slate-100 dark:border-surface-700 flex items-center justify-between">
                <button
                  onClick={() => toggleItemAvailability(dish.id)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded transition ${
                    dish.isAvailable
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {dish.isAvailable ? 'In Stock' : 'Mark In Stock'}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingItem(dish);
                      setFormState(dish);
                      setIsNewModalOpen(true);
                    }}
                    className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-700 text-slate-600 dark:text-slate-300"
                    title="Edit Dish"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteMenuItem(dish.id)}
                    className="p-1.5 rounded hover:bg-rose-100 dark:hover:bg-rose-950/40 text-rose-600"
                    title="Delete Dish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / New Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-surface-700 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {editingItem ? 'Edit Dish Details' : 'Add New Menu Item'}
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Dish Name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  placeholder="e.g. Special Jungli Chicken Curry"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Food Type</label>
                  <select
                    value={formState.foodType}
                    onChange={(e) => setFormState({ ...formState, foodType: e.target.value as FoodType })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  >
                    <option value="NON_VEG">Non-Veg (Red)</option>
                    <option value="VEG">Veg (Green)</option>
                    <option value="EGG">Egg (Amber)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={formState.price}
                    onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Estimated Ingredient Cost (₹)</label>
                  <input
                    type="number"
                    value={formState.estimatedCost}
                    onChange={(e) => setFormState({ ...formState, estimatedCost: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Food Image URL</label>
                <input
                  type="text"
                  value={formState.image}
                  onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsNewModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-sm"
              >
                Save Dish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
