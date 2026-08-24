import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  MenuItem, 
  Category, 
  Order, 
  Table, 
  Ingredient, 
  Expense, 
  WastageLog, 
  AIAdvisorInsight, 
  StaffMember, 
  CartItem, 
  Role,
  OrderStatus,
  PaymentMethod,
  TableStatus
} from '../types';
import { INITIAL_MENU_ITEMS, MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menuData';
import { 
  INITIAL_TABLES, 
  INITIAL_INGREDIENTS, 
  INITIAL_EXPENSES, 
  INITIAL_WASTAGE_LOGS, 
  INITIAL_AI_INSIGHTS, 
  INITIAL_STAFF 
} from '../data/operationalData';

// Initial sample live orders
const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'ZJ-1041',
    tableId: 'T-01',
    tableName: 'Table 01',
    customerName: 'Rahul Verma',
    customerPhone: '9845012345',
    orderType: 'DINE_IN',
    status: 'ACCEPTED',
    items: [
      { id: 'c-1', menuItemId: 'bir-3', name: 'Chicken Biryani Single', price: 180, quantity: 2, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-2', menuItemId: 'tk-1', name: 'Tandoori Chicken (Half)', price: 220, quantity: 1, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-3', menuItemId: 'rb-1', name: 'Butter Naan', price: 35, quantity: 2, foodType: 'VEG', status: 'PREPARING' }
    ],
    subtotal: 615,
    tax: 30.75,
    discount: 0,
    total: 646,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 20 * 60000).toISOString(),
    specialNotes: 'Make biryani medium spicy. Serve raita extra cold.'
  },
  {
    id: 'ord-102',
    orderNumber: 'ZJ-1042',
    tableId: 'T-02',
    tableName: 'Table 02',
    customerName: 'Kavita Reddy',
    orderType: 'DINE_IN',
    status: 'PREPARING',
    items: [
      { id: 'c-4', menuItemId: 'bir-10', name: 'Mutton Biryani Full', price: 350, quantity: 1, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-5', menuItemId: 'cs-5', name: 'Chicken Majestic', price: 280, quantity: 1, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-6', menuItemId: 'sp-1', name: 'Chicken Manchow Soup', price: 120, quantity: 2, foodType: 'NON_VEG', status: 'PREPARING' }
    ],
    subtotal: 870,
    tax: 43.5,
    discount: 0,
    total: 914,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 14 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 60000).toISOString(),
  },
  {
    id: 'ord-103',
    orderNumber: 'ZJ-1043',
    tableId: 'T-04',
    tableName: 'Table 04',
    customerName: 'Dr. Srinivas Rao',
    customerPhone: '9880011223',
    orderType: 'DINE_IN',
    status: 'SERVED',
    items: [
      { id: 'c-7', menuItemId: 'bir-6', name: 'Chicken Biryani Family Pack', price: 700, quantity: 1, foodType: 'NON_VEG', status: 'SERVED' },
      { id: 'c-8', menuItemId: 'cs-7', name: 'Chicken Lollipop', price: 280, quantity: 1, foodType: 'NON_VEG', status: 'SERVED' },
      { id: 'c-9', menuItemId: 'cc-1', name: 'Butter Chicken', price: 300, quantity: 1, foodType: 'NON_VEG', status: 'SERVED' },
      { id: 'c-10', menuItemId: 'rb-2', name: 'Garlic Naan', price: 50, quantity: 4, foodType: 'VEG', status: 'SERVED' }
    ],
    subtotal: 1480,
    tax: 74,
    discount: 50,
    total: 1504,
    paymentStatus: 'BILL_REQUESTED',
    createdAt: new Date(Date.now() - 48 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 8 * 60000).toISOString(),
    specialNotes: 'Bill requested via QR code'
  },
  {
    id: 'ord-104',
    orderNumber: 'ZJ-1044',
    tableId: 'T-05',
    tableName: 'Table 05 (AC)',
    customerName: 'Sameer Baig',
    orderType: 'DINE_IN',
    status: 'ACCEPTED',
    items: [
      { id: 'c-11', menuItemId: 'bir-8', name: 'Chicken 65 Special Biryani', price: 300, quantity: 2, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-12', menuItemId: 'sg-2', name: 'Spl. Cheese Chicken Shawarma', price: 160, quantity: 2, foodType: 'NON_VEG', status: 'PREPARING' }
    ],
    subtotal: 920,
    tax: 46,
    discount: 0,
    total: 966,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 6 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60000).toISOString()
  }
];

interface RestaurantState {
  // Navigation & Role Context
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  
  // Menu
  categories: Category[];
  menuItems: MenuItem[];
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleItemAvailability: (id: string) => void;

  // Cart (Customer QR ordering)
  cart: CartItem[];
  currentTableId: string;
  orderType: 'DINE_IN' | 'TAKEAWAY';
  setCurrentTableId: (tableId: string) => void;
  setOrderType: (type: 'DINE_IN' | 'TAKEAWAY') => void;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;

  // Active Orders & KDS
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderItemStatus: (orderId: string, itemId: string, status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED') => void;
  modifyOrderItems: (orderId: string, items: CartItem[]) => void;
  cancelOrder: (orderId: string, reason?: string) => void;
  
  // Billing & Payment Settlement
  settleOrderPayment: (orderId: string, paymentMethod: PaymentMethod, discount?: number) => void;
  requestBillForTable: (tableId: string) => void;
  callWaiterForTable: (tableId: string, reason?: string) => void;

  // Tables
  tables: Table[];
  updateTableStatus: (tableId: string, status: TableStatus, orderId?: string) => void;
  transferTable: (fromTableId: string, toTableId: string) => void;

  // Inventory & Recipes
  ingredients: Ingredient[];
  updateIngredientStock: (id: string, newStock: number) => void;
  adjustIngredientStock: (id: string, delta: number) => void;
  addIngredient: (ingredient: Ingredient) => void;
  wastageLogs: WastageLog[];
  logWastage: (log: Omit<WastageLog, 'id' | 'date'>) => void;

  // Expenses
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;

  // AI Insights
  aiInsights: AIAdvisorInsight[];
  dismissInsight: (id: string) => void;

  // Staff
  staffList: StaffMember[];
  updateStaffRole: (id: string, role: Role) => void;

  // Audio Alerts / KDS sound
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  
  // Notification banner
  notifications: Array<{ id: string; message: string; type: 'info' | 'success' | 'alert'; time: string }>;
  addNotification: (message: string, type?: 'info' | 'success' | 'alert') => void;
  dismissNotification: (id: string) => void;
}

export const useRestaurantStore = create<RestaurantState>()(
  persist(
    (set, get) => ({
      currentRole: 'OWNER',
      setCurrentRole: (role) => set({ currentRole: role }),

      categories: MENU_CATEGORIES,
      menuItems: INITIAL_MENU_ITEMS,
      addMenuItem: (item) => set((state) => ({ menuItems: [item, ...state.menuItems] })),
      updateMenuItem: (id, updates) =>
        set((state) => ({
          menuItems: state.menuItems.map((item) => (item.id === id ? { ...item, ...updates } : item)),
        })),
      deleteMenuItem: (id) =>
        set((state) => ({
          menuItems: state.menuItems.filter((item) => item.id !== id),
        })),
      toggleItemAvailability: (id) =>
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
          ),
        })),

      // Cart
      cart: [],
      currentTableId: 'T-04',
      orderType: 'DINE_IN',
      setCurrentTableId: (tableId) => set({ currentTableId: tableId }),
      setOrderType: (type) => set({ orderType: type }),
      addToCart: (item) =>
        set((state) => {
          const uniqueId = `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
          // Check if identical item (same id, variant, addons, instructions) already in cart
          const existingIndex = state.cart.findIndex(
            (c) =>
              c.menuItemId === item.menuItemId &&
              c.selectedVariant?.id === item.selectedVariant?.id &&
              c.specialInstructions === item.specialInstructions
          );
          if (existingIndex > -1) {
            const updated = [...state.cart];
            updated[existingIndex].quantity += item.quantity;
            return { cart: updated };
          }
          return { cart: [...state.cart, { ...item, id: uniqueId }] };
        }),
      updateCartQuantity: (id, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((c) => c.id !== id)
              : state.cart.map((c) => (c.id === id ? { ...c, quantity } : c)),
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.id !== id),
        })),
      clearCart: () => set({ cart: [] }),

      // Orders
      orders: INITIAL_ORDERS,
      createOrder: (orderData) => {
        const orderNumber = `ZJ-${Math.floor(1000 + Math.random() * 9000)}`;
        const subtotal = (orderData.items || []).reduce((sum, item) => sum + item.price * item.quantity, 0);
        const tax = Math.round(subtotal * RESTAURANT_INFO.gstRate * 100) / 100;
        const discount = orderData.discount || 0;
        const total = Math.max(0, subtotal + tax - discount);

        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          orderNumber,
          tableId: orderData.tableId,
          tableName: orderData.tableName,
          customerName: orderData.customerName || 'Walk-in Guest',
          customerPhone: orderData.customerPhone,
          orderType: orderData.orderType || 'DINE_IN',
          status: 'NEW',
          items: (orderData.items || []).map((it) => ({ ...it, status: 'PENDING' })),
          subtotal,
          tax,
          discount,
          total,
          paymentStatus: 'UNPAID',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          specialNotes: orderData.specialNotes,
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          // Update table status if dine in
          tables: orderData.tableId
            ? state.tables.map((t) =>
                t.id === orderData.tableId
                  ? { ...t, status: 'ORDERING', currentOrderId: newOrder.id, openedAt: t.openedAt || new Date().toISOString() }
                  : t
              )
            : state.tables,
        }));

        get().addNotification(`New order #${orderNumber} received for ${orderData.tableName || 'Takeaway'}!`, 'info');
        return newOrder;
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => {
          const targetOrder = state.orders.find((o) => o.id === orderId);
          const updatedOrders = state.orders.map((o) =>
            o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
          );

          // Sync with table status
          let updatedTables = state.tables;
          if (targetOrder?.tableId) {
            let tableStatus: TableStatus = 'OCCUPIED';
            if (status === 'PREPARING') tableStatus = 'PREPARING';
            if (status === 'COMPLETED' || status === 'CANCELLED') tableStatus = 'AVAILABLE';
            
            updatedTables = state.tables.map((t) =>
              t.id === targetOrder.tableId
                ? {
                    ...t,
                    status: tableStatus,
                    currentOrderId: (status === 'COMPLETED' || status === 'CANCELLED') ? undefined : t.currentOrderId,
                  }
                : t
            );
          }

          return { orders: updatedOrders, tables: updatedTables };
        });
      },

      updateOrderItemStatus: (orderId, itemId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  items: o.items.map((it) => (it.id === itemId ? { ...it, status } : it)),
                  updatedAt: new Date().toISOString(),
                }
              : o
          ),
        })),

      modifyOrderItems: (orderId, items) =>
        set((state) => {
          const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
          const tax = Math.round(subtotal * RESTAURANT_INFO.gstRate * 100) / 100;
          return {
            orders: state.orders.map((o) => {
              if (o.id === orderId) {
                const total = Math.max(0, subtotal + tax - (o.discount || 0));
                return { ...o, items, subtotal, tax, total, updatedAt: new Date().toISOString() };
              }
              return o;
            }),
          };
        }),

      cancelOrder: (orderId, reason) =>
        set((state) => {
          const targetOrder = state.orders.find((o) => o.id === orderId);
          return {
            orders: state.orders.map((o) =>
              o.id === orderId
                ? { ...o, status: 'CANCELLED', specialNotes: reason ? `Cancelled: ${reason}` : o.specialNotes }
                : o
            ),
            tables: targetOrder?.tableId
              ? state.tables.map((t) =>
                  t.id === targetOrder.tableId ? { ...t, status: 'AVAILABLE', currentOrderId: undefined } : t
                )
              : state.tables,
          };
        }),

      settleOrderPayment: (orderId, paymentMethod, discount = 0) =>
        set((state) => {
          const targetOrder = state.orders.find((o) => o.id === orderId);
          if (!targetOrder) return state;

          const total = Math.max(0, targetOrder.subtotal + targetOrder.tax - discount);
          const updatedOrders = state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  paymentStatus: 'PAID' as const,
                  status: 'COMPLETED' as const,
                  paymentMethod,
                  discount,
                  total,
                  updatedAt: new Date().toISOString(),
                }
              : o
          );

          // Free up the table
          const updatedTables = targetOrder.tableId
            ? state.tables.map((t) =>
                t.id === targetOrder.tableId ? { ...t, status: 'AVAILABLE' as TableStatus, currentOrderId: undefined, openedAt: undefined } : t
              )
            : state.tables;

          get().addNotification(`Order #${targetOrder.orderNumber} settled successfully via ${paymentMethod}!`, 'success');
          return { orders: updatedOrders, tables: updatedTables };
        }),

      requestBillForTable: (tableId) =>
        set((state) => {
          const table = state.tables.find((t) => t.id === tableId);
          const updatedTables = state.tables.map((t) =>
            t.id === tableId ? { ...t, status: 'BILL_REQUESTED' as TableStatus } : t
          );
          const updatedOrders = state.orders.map((o) =>
            o.tableId === tableId && o.status !== 'COMPLETED' && o.status !== 'CANCELLED'
              ? { ...o, paymentStatus: 'BILL_REQUESTED' as const }
              : o
          );
          get().addNotification(`Bill requested by ${table?.name || 'Table'}!`, 'info');
          return { tables: updatedTables, orders: updatedOrders };
        }),

      callWaiterForTable: (tableId, reason) => {
        const table = get().tables.find((t) => t.id === tableId);
        get().addNotification(`🔔 Waiter called at ${table?.name || 'Table'}${reason ? `: ${reason}` : ''}`, 'alert');
      },

      // Tables
      tables: INITIAL_TABLES,
      updateTableStatus: (tableId, status, orderId) =>
        set((state) => ({
          tables: state.tables.map((t) =>
            t.id === tableId ? { ...t, status, currentOrderId: orderId !== undefined ? orderId : t.currentOrderId } : t
          ),
        })),
      transferTable: (fromTableId, toTableId) =>
        set((state) => {
          const sourceTable = state.tables.find((t) => t.id === fromTableId);
          if (!sourceTable || !sourceTable.currentOrderId) return state;

          const orderId = sourceTable.currentOrderId;
          const targetTable = state.tables.find((t) => t.id === toTableId);

          return {
            tables: state.tables.map((t) => {
              if (t.id === fromTableId) return { ...t, status: 'AVAILABLE', currentOrderId: undefined, openedAt: undefined };
              if (t.id === toTableId) return { ...t, status: 'OCCUPIED', currentOrderId: orderId, openedAt: sourceTable.openedAt };
              return t;
            }),
            orders: state.orders.map((o) =>
              o.id === orderId ? { ...o, tableId: toTableId, tableName: targetTable?.name || toTableId } : o
            ),
          };
        }),

      // Inventory
      ingredients: INITIAL_INGREDIENTS,
      updateIngredientStock: (id, newStock) =>
        set((state) => ({
          ingredients: state.ingredients.map((ing) => (ing.id === id ? { ...ing, currentStock: newStock } : ing)),
        })),
      adjustIngredientStock: (id, delta) =>
        set((state) => ({
          ingredients: state.ingredients.map((ing) =>
            ing.id === id ? { ...ing, currentStock: Math.max(0, ing.currentStock + delta) } : ing
          ),
        })),
      addIngredient: (ingredient) =>
        set((state) => ({
          ingredients: [ingredient, ...state.ingredients],
        })),

      // Wastage
      wastageLogs: INITIAL_WASTAGE_LOGS,
      logWastage: (log) =>
        set((state) => {
          const newLog: WastageLog = {
            ...log,
            id: `w-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
          };
          // Automatically deduct from stock
          const updatedIngredients = state.ingredients.map((ing) =>
            ing.id === log.ingredientId
              ? { ...ing, currentStock: Math.max(0, ing.currentStock - log.quantity) }
              : ing
          );
          get().addNotification(`Logged ${log.quantity} ${log.unit} wastage for ${log.ingredientName}`, 'alert');
          return { wastageLogs: [newLog, ...state.wastageLogs], ingredients: updatedIngredients };
        }),

      // Expenses
      expenses: INITIAL_EXPENSES,
      addExpense: (exp) =>
        set((state) => ({
          expenses: [{ ...exp, id: `exp-${Date.now()}` }, ...state.expenses],
        })),
      deleteExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      // AI Insights
      aiInsights: INITIAL_AI_INSIGHTS,
      dismissInsight: (id) =>
        set((state) => ({
          aiInsights: state.aiInsights.filter((i) => i.id !== id),
        })),

      // Staff
      staffList: INITIAL_STAFF,
      updateStaffRole: (id, role) =>
        set((state) => ({
          staffList: state.staffList.map((st) => (st.id === id ? { ...st, role } : st)),
        })),

      soundEnabled: true,
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),

      notifications: [],
      addNotification: (message, type = 'info') =>
        set((state) => ({
          notifications: [
            { id: `notif-${Date.now()}`, message, type, time: new Date().toLocaleTimeString() },
            ...state.notifications.slice(0, 9),
          ],
        })),
      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
    }),
    {
      name: 'zaika-jung-rms-store-v1',
      partialize: (state) => ({
        cart: state.cart,
        currentTableId: state.currentTableId,
        orderType: state.orderType,
        currentRole: state.currentRole,
        menuItems: state.menuItems,
        orders: state.orders,
        tables: state.tables,
        ingredients: state.ingredients,
        expenses: state.expenses,
        wastageLogs: state.wastageLogs,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
