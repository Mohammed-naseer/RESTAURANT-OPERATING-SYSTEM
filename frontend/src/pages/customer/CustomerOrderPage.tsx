import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingBag, 
  Flame, 
  Plus, 
  Minus, 
  X, 
  ChevronRight, 
  BellRing, 
  Receipt, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft,
  UtensilsCrossed,
  Info,
  Clock
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { MenuItem, DishVariant, DishAddon, FoodType, Order } from '../../types';
import { RESTAURANT_INFO } from '../../data/menuData';
import { FoodTypeBadge } from '../../components/common/FoodTypeBadge';
import { formatCurrency } from '../../utils';
import confetti from 'canvas-confetti';

export const CustomerOrderPage: React.FC = () => {
  const { tableId = 'T-04' } = useParams<{ tableId?: string }>();
  const navigate = useNavigate();

  const { 
    menuItems, 
    categories, 
    cart, 
    orderType, 
    setOrderType, 
    addToCart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart,
    createOrder,
    callWaiterForTable,
    requestBillForTable,
    tables
  } = useRestaurantStore();

  const currentTable = tables.find((t) => t.id === tableId) || { name: `Table ${tableId}`, id: tableId };

  // State
  const [selectedCategory, setSelectedCategory] = useState<string>('biryani');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDishModal, setSelectedDishModal] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<Order | null>(null);
  const [waiterCalled, setWaiterCalled] = useState(false);
  const [billRequested, setBillRequested] = useState(false);

  // Modal customization state
  const [modalVariant, setModalVariant] = useState<DishVariant | undefined>(undefined);
  const [modalAddons, setModalAddons] = useState<DishAddon[]>([]);
  const [modalInstructions, setModalInstructions] = useState('');
  const [modalQuantity, setModalQuantity] = useState(1);

  // Filtered menu
  const filteredDishes = menuItems.filter((dish) => {
    if (!dish.isAvailable) return false;
    if (vegOnly && dish.foodType !== 'VEG') return false;
    if (selectedCategory && dish.category !== selectedCategory) return false;
    if (searchTerm) {
      const matchName = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDesc = dish.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchName || matchDesc;
    }
    return true;
  });

  const cartItemCount = cart.reduce((sum, it) => sum + it.quantity, 0);
  const cartSubtotal = cart.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const cartTax = Math.round(cartSubtotal * RESTAURANT_INFO.gstRate * 100) / 100;
  const cartTotal = cartSubtotal + cartTax;

  const handleOpenDishModal = (dish: MenuItem) => {
    setSelectedDishModal(dish);
    setModalVariant(dish.variants ? dish.variants[0] : undefined);
    setModalAddons([]);
    setModalInstructions('');
    setModalQuantity(1);
  };

  const handleAddCustomizedToCart = () => {
    if (!selectedDishModal) return;
    const basePrice = modalVariant ? modalVariant.price : selectedDishModal.price;
    const addonsPrice = modalAddons.reduce((s, a) => s + a.price, 0);
    const finalPrice = basePrice + addonsPrice;

    addToCart({
      menuItemId: selectedDishModal.id,
      name: selectedDishModal.name,
      price: finalPrice,
      quantity: modalQuantity,
      selectedVariant: modalVariant,
      selectedAddons: modalAddons,
      foodType: selectedDishModal.foodType,
      specialInstructions: modalInstructions.trim(),
      image: selectedDishModal.image
    });

    setSelectedDishModal(null);
    setIsCartOpen(true);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    const newOrder = createOrder({
      tableId: orderType === 'DINE_IN' ? currentTable.id : undefined,
      tableName: orderType === 'DINE_IN' ? currentTable.name : undefined,
      orderType,
      items: cart,
      customerName: 'Dine-in Guest'
    });

    clearCart();
    setIsCartOpen(false);
    setOrderPlaced(newOrder);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  const handleCallWaiter = () => {
    callWaiterForTable(currentTable.id, 'Customer pressed Call Waiter on QR view');
    setWaiterCalled(true);
    setTimeout(() => setWaiterCalled(false), 4000);
  };

  const handleRequestBill = () => {
    requestBillForTable(currentTable.id);
    setBillRequested(true);
    setTimeout(() => setBillRequested(false), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-28">
      {/* Mobile-first Header with Authentic Zaika Jung Branding */}
      <header className="sticky top-0 bg-surface-900 text-white z-40 shadow-lg border-b border-surface-800">
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center font-black text-xl text-white shadow-glow">
                Z
              </div>
              <div>
                <h1 className="font-bold text-sm leading-tight tracking-wide text-white">
                  {RESTAURANT_INFO.name}
                </h1>
                <p className="text-[11px] text-amber-400 font-medium">{RESTAURANT_INFO.tagline}</p>
              </div>
            </div>

            {/* Table Badge & Dine In / Takeaway Switch */}
            <div className="flex items-center gap-2">
              <div className="bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold">
                {currentTable.name}
              </div>
            </div>
          </div>

          {/* Quick Service Action Buttons */}
          <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-surface-800">
            <button
              onClick={handleCallWaiter}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition ${
                waiterCalled
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                  : 'bg-surface-800 text-amber-300 border-amber-500/20 hover:bg-surface-700'
              }`}
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>{waiterCalled ? 'Waiter Notified! 🔔' : 'Call Waiter'}</span>
            </button>

            <button
              onClick={handleRequestBill}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition ${
                billRequested
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-surface-800 text-slate-200 border-surface-700 hover:bg-surface-700'
              }`}
            >
              <Receipt className="w-3.5 h-3.5 text-amber-400" />
              <span>{billRequested ? 'Bill Requested! 🧾' : 'Request Bill'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search & Veg/Non-Veg Filter Controls */}
      <div className="max-w-xl mx-auto px-4 pt-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search biryani, kebabs, curries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-subtle"
            />
          </div>

          {/* Pure Veg Toggle */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
              vegOnly
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className="w-3 h-3 rounded-sm border border-current flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
            </span>
            <span>VEG</span>
          </button>
        </div>

        {/* Categories Horizontal Scroller */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchTerm('');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id && !searchTerm
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Dishes List */}
      <main className="max-w-xl mx-auto px-4 mt-4 space-y-3">
        {filteredDishes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
            <UtensilsCrossed className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="font-bold text-sm text-slate-700">No dishes match your selection</p>
            <p className="text-xs text-slate-400 mt-1">Try switching categories or disabling the Veg filter.</p>
          </div>
        ) : (
          filteredDishes.map((dish) => {
            const inCartItem = cart.find((c) => c.menuItemId === dish.id);

            return (
              <div
                key={dish.id}
                onClick={() => handleOpenDishModal(dish)}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-subtle hover:shadow-md transition cursor-pointer flex gap-3 items-center justify-between"
              >
                {/* Left: Info */}
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    <FoodTypeBadge type={dish.foodType} size="sm" />
                    {dish.spiceLevel > 0 && (
                      <span className="text-[10px] text-amber-600 flex items-center font-bold">
                        <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {dish.spiceLevel === 1 ? 'Mild' : dish.spiceLevel === 2 ? 'Medium' : 'Spicy'}
                      </span>
                    )}
                    {dish.isBestseller && (
                      <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                        Bestseller
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 mt-1 line-clamp-1">
                    {dish.name}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                    {dish.description}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-black text-sm text-slate-900">
                      {formatCurrency(dish.price)}
                    </span>
                    {dish.variants && (
                      <span className="text-[10px] text-slate-400">• Customizable</span>
                    )}
                  </div>
                </div>

                {/* Right: Dish Photo + Add Button */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-1 bottom-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDishModal(dish);
                      }}
                      className="w-full py-1 bg-white/95 backdrop-blur-sm hover:bg-brand-600 hover:text-white text-brand-600 font-bold text-xs rounded-lg shadow-md border border-brand-200 transition flex items-center justify-center gap-0.5"
                    >
                      <Plus className="w-3 h-3" /> ADD
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </main>

      {/* Floating Bottom Cart Bar */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-4 inset-x-4 max-w-xl mx-auto z-40 animate-fade-in">
          <div
            onClick={() => setIsCartOpen(true)}
            className="bg-brand-600 hover:bg-brand-700 text-white p-3.5 rounded-2xl shadow-xl flex items-center justify-between cursor-pointer transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm">
                {cartItemCount}
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-100 leading-none">View Active Order</p>
                <p className="text-sm font-black mt-0.5">{formatCurrency(cartTotal)}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 font-bold text-xs tracking-wide uppercase bg-black/20 px-3 py-1.5 rounded-xl">
              <span>Review Cart</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      )}

      {/* Dish Customization Modal */}
      {selectedDishModal && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full max-h-[85vh] overflow-y-auto p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <FoodTypeBadge type={selectedDishModal.foodType} size="sm" />
                  <h3 className="font-black text-base text-slate-900">{selectedDishModal.name}</h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">{selectedDishModal.description}</p>
              </div>
              <button
                onClick={() => setSelectedDishModal(null)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Portions / Variants */}
            {selectedDishModal.variants && selectedDishModal.variants.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select Portion Size</h4>
                <div className="space-y-1.5">
                  {selectedDishModal.variants.map((v) => (
                    <label
                      key={v.id}
                      onClick={() => setModalVariant(v)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        modalVariant?.id === v.id
                          ? 'border-brand-500 bg-brand-50/50 text-brand-900 font-bold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{v.name}</span>
                      <span>{formatCurrency(v.price)}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {selectedDishModal.addons && selectedDishModal.addons.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Extra Add-ons</h4>
                <div className="space-y-1.5">
                  {selectedDishModal.addons.map((addon) => {
                    const isSelected = modalAddons.some((a) => a.id === addon.id);
                    return (
                      <label
                        key={addon.id}
                        onClick={() => {
                          if (isSelected) {
                            setModalAddons(modalAddons.filter((a) => a.id !== addon.id));
                          } else {
                            setModalAddons([...modalAddons, addon]);
                          }
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                          isSelected
                            ? 'border-brand-500 bg-brand-50/50 text-brand-900 font-bold'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>+ {addon.name}</span>
                        <span>{formatCurrency(addon.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="space-y-1 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Cooking Notes for Chef
              </label>
              <input
                type="text"
                placeholder="e.g. Less spicy, extra crispy, sauce on side"
                value={modalInstructions}
                onChange={(e) => setModalInstructions(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
              />
            </div>

            {/* Quantity + Add to Cart Button */}
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                <button
                  onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                  className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-slate-700 shadow-sm"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-bold text-xs">{modalQuantity}</span>
                <button
                  onClick={() => setModalQuantity(modalQuantity + 1)}
                  className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-slate-700 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAddCustomizedToCart}
                className="flex-1 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg transition"
              >
                Add to Cart • {formatCurrency(((modalVariant ? modalVariant.price : selectedDishModal.price) + modalAddons.reduce((s, a) => s + a.price, 0)) * modalQuantity)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-base text-slate-900">Your Order Cart</h3>
                <p className="text-xs text-slate-500">{currentTable.name} • {orderType.replace('_', ' ')}</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-1 text-slate-400 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="p-3 bg-slate-50 rounded-xl flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="font-bold text-xs text-slate-900">{item.name}</p>
                    {item.selectedVariant && (
                      <p className="text-[11px] text-slate-500">Size: {item.selectedVariant.name}</p>
                    )}
                    {item.selectedAddons && item.selectedAddons.length > 0 && (
                      <p className="text-[11px] text-amber-700">
                        + {item.selectedAddons.map((a) => a.name).join(', ')}
                      </p>
                    )}
                    {item.specialInstructions && (
                      <p className="text-[10px] text-orange-600 italic">Note: "{item.specialInstructions}"</p>
                    )}
                    <p className="font-bold text-xs text-brand-600 mt-1">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center border border-slate-200 rounded-lg bg-white p-0.5">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center font-bold text-slate-600"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center font-bold text-slate-600"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bill Summary */}
            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>GST (5%)</span>
                <span>{formatCurrency(cartTax)}</span>
              </div>
              <div className="flex justify-between font-black text-sm text-slate-900 pt-2 border-t border-slate-100">
                <span>Total Amount</span>
                <span className="text-brand-600">{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg transition"
            >
              Send Order to Kitchen ({formatCurrency(cartTotal)})
            </button>
          </div>
        </div>
      )}

      {/* Order Confirmed & Live Status Tracking Modal */}
      {orderPlaced && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-bold text-lg text-slate-900">Order Placed to Kitchen!</h3>
              <p className="text-xs text-slate-500 mt-1">Ticket Number: <span className="font-bold text-brand-600">{orderPlaced.orderNumber}</span></p>
              <p className="text-[11px] text-slate-400">Associated with {orderPlaced.tableName}</p>
            </div>

            {/* Live Status Stepper */}
            <div className="p-3 bg-slate-50 rounded-2xl space-y-2 text-left text-xs">
              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>1. Order Received by Kitchen</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span>2. Chef Preparing ({orderPlaced.items.length} dishes)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span>3. Ready & Served to Table</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setOrderPlaced(null)}
                className="flex-1 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition"
              >
                Order More Items
              </button>
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="px-3 py-2.5 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl hover:bg-slate-200"
              >
                Admin View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
