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
  RestaurantTenant
} from '../types';
import { INITIAL_MENU_ITEMS, MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menuData';
import { 
  INITIAL_TABLES, 
  INITIAL_INGREDIENTS, 
  INITIAL_EXPENSES, 
  INITIAL_WASTAGE_LOGS, 
  INITIAL_AI_INSIGHTS, 
  INITIAL_STAFF,
  INITIAL_RESTAURANTS_MULTI_TENANT
} from '../data/operationalData';

// Realistic live active tickets for Zaika Jung
const SEED_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'ZJ-1041',
    restaurantId: 'rest-001',
    tableId: 'T-01',
    tableName: 'T01',
    customerName: 'Rahul Verma',
    customerPhone: '9845012345',
    orderType: 'DINE_IN',
    status: 'ACCEPTED',
    items: [
      { id: 'c-1', menuItemId: 'bir-3', name: 'Chicken Biryani Single', price: 180, quantity: 2, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-2', menuItemId: 'tk-1', name: 'Tandoori Chicken (Half)', price: 220, quantity: 1, foodType: 'NON_VEG', status: 'PREPARING' },
      { id: 'c-3', menuItemId: 'rb-1', name: 'Butter Naan', price: 35, quantity: 2, foodType: 'VEG', status: 'PREPARING' }
    ],
    subtotal: 650,
    tax: 32.5,
    discount: 0,
    total: 682.5,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 18 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 60000).toISOString(),
    specialNotes: 'Medium spicy. Serve raita cold.'
  },
  {
    id: 'ord-102',
    orderNumber: 'ZJ-1042',
    restaurantId: 'rest-001',
    tableId: 'T-02',
    tableName: 'T02',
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
    total: 913.5,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60000).toISOString(),
    specialNotes: 'No onions in soup.'
  },
  {
    id: 'ord-103',
    orderNumber: 'ZJ-1043',
    restaurantId: 'rest-001',
    tableId: 'T-05',
    tableName: 'T05',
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
    createdAt: new Date(Date.now() - 42 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 60000).toISOString(),
    specialNotes: 'Guest requested printed tax invoice.'
  },
  {
    id: 'ord-104',
    orderNumber: 'ZJ-1044',
    restaurantId: 'rest-001',
    tableId: 'T-07',
    tableName: 'T07',
    customerName: 'Sameer Baig',
    orderType: 'DINE_IN',
    status: 'NEW',
    items: [
      { id: 'c-11', menuItemId: 'bir-8', name: 'Chicken 65 Special Biryani', price: 300, quantity: 2, foodType: 'NON_VEG', status: 'PENDING' },
      { id: 'c-12', menuItemId: 'sg-2', name: 'Spl. Cheese Chicken Shawarma', price: 160, quantity: 2, foodType: 'NON_VEG', status: 'PENDING' }
    ],
    subtotal: 920,
    tax: 46,
    discount: 0,
    total: 966,
    paymentStatus: 'UNPAID',
    createdAt: new Date(Date.now() - 4 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 60000).toISOString()
  }
];

class RestaurantDatabaseService {
  private orders: Order[] = SEED_ORDERS;
  private menuItems: MenuItem[] = INITIAL_MENU_ITEMS;
  private categories: Category[] = MENU_CATEGORIES;
  private tables: Table[] = INITIAL_TABLES;
  private ingredients: Ingredient[] = INITIAL_INGREDIENTS;
  private expenses: Expense[] = INITIAL_EXPENSES;
  private wastageLogs: WastageLog[] = INITIAL_WASTAGE_LOGS;
  private aiInsights: AIAdvisorInsight[] = INITIAL_AI_INSIGHTS;
  private staffList: StaffMember[] = INITIAL_STAFF;
  private restaurants: RestaurantTenant[] = INITIAL_RESTAURANTS_MULTI_TENANT;

  // --- ORDERS ---
  async getOrders(restaurantId = 'rest-001'): Promise<Order[]> {
    return [...this.orders.filter(o => !o.restaurantId || o.restaurantId === restaurantId)];
  }

  async createOrder(data: Partial<Order>): Promise<Order> {
    const orderNumber = `ZJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const subtotal = (data.items || []).reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * RESTAURANT_INFO.gstRate * 100) / 100;
    const discount = data.discount || 0;
    const total = Math.max(0, subtotal + tax - discount);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      restaurantId: data.restaurantId || 'rest-001',
      orderNumber,
      tableId: data.tableId,
      tableName: data.tableName,
      customerName: data.customerName || 'Walk-in Guest',
      customerPhone: data.customerPhone,
      orderType: data.orderType || 'DINE_IN',
      status: 'NEW',
      items: (data.items || []).map(it => ({ ...it, status: 'PENDING' })),
      subtotal,
      tax,
      discount,
      total,
      paymentStatus: 'UNPAID',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      specialNotes: data.specialNotes,
    };

    this.orders = [newOrder, ...this.orders];

    // Deduct stock for items having recipe mappings
    for (const item of newOrder.items) {
      const dish = this.menuItems.find(m => m.id === item.menuItemId);
      if (dish?.recipe) {
        for (const ing of dish.recipe) {
          const target = this.ingredients.find(i => i.id === ing.ingredientId);
          if (target) {
            target.currentStock = Math.max(0, target.currentStock - (ing.quantity * item.quantity));
          }
        }
      }
    }

    // Update table state
    if (data.tableId) {
      this.tables = this.tables.map(t => 
        t.id === data.tableId ? { ...t, status: 'OCCUPIED', currentOrderId: newOrder.id, openedAt: t.openedAt || new Date().toISOString() } : t
      );
    }

    return newOrder;
  }

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<Order | null> {
    const target = this.orders.find(o => o.id === orderId);
    if (!target) return null;
    target.status = status;
    target.updatedAt = new Date().toISOString();

    if (target.tableId) {
      let tblStatus = 'OCCUPIED';
      if (status === 'PREPARING') tblStatus = 'PREPARING';
      if (status === 'COMPLETED' || status === 'CANCELLED') tblStatus = 'AVAILABLE';
      this.tables = this.tables.map(t => 
        t.id === target.tableId ? { ...t, status: tblStatus as any, currentOrderId: (status === 'COMPLETED' || status === 'CANCELLED') ? undefined : t.currentOrderId } : t
      );
    }
    return target;
  }

  async updateOrderItemStatus(orderId: string, itemId: string, status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED'): Promise<void> {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.items = order.items.map(it => it.id === itemId ? { ...it, status } : it);
      order.updatedAt = new Date().toISOString();
    }
  }

  async settleOrderPayment(orderId: string, paymentMethod: Order['paymentMethod'], discount = 0): Promise<Order | null> {
    const target = this.orders.find(o => o.id === orderId);
    if (!target) return null;

    target.paymentStatus = 'PAID';
    target.status = 'COMPLETED';
    target.paymentMethod = paymentMethod;
    target.discount = discount;
    target.total = Math.max(0, target.subtotal + target.tax - discount);
    target.updatedAt = new Date().toISOString();

    if (target.tableId) {
      this.tables = this.tables.map(t => 
        t.id === target.tableId ? { ...t, status: 'AVAILABLE', currentOrderId: undefined, openedAt: undefined } : t
      );
    }
    return target;
  }

  async cancelOrder(orderId: string, reason?: string): Promise<void> {
    const target = this.orders.find(o => o.id === orderId);
    if (target) {
      target.status = 'CANCELLED';
      target.specialNotes = reason ? `Cancelled: ${reason}` : target.specialNotes;
      if (target.tableId) {
        this.tables = this.tables.map(t => 
          t.id === target.tableId ? { ...t, status: 'AVAILABLE', currentOrderId: undefined } : t
        );
      }
    }
  }

  // --- TABLES ---
  async getTables(restaurantId = 'rest-001'): Promise<Table[]> {
    return [...this.tables];
  }

  async requestBillForTable(tableId: string): Promise<void> {
    this.tables = this.tables.map(t => t.id === tableId ? { ...t, status: 'BILL_REQUESTED' } : t);
    this.orders = this.orders.map(o => (o.tableId === tableId && o.status !== 'COMPLETED' && o.status !== 'CANCELLED') ? { ...o, paymentStatus: 'BILL_REQUESTED' } : o);
  }

  async transferTable(fromTableId: string, toTableId: string): Promise<void> {
    const sourceTable = this.tables.find(t => t.id === fromTableId);
    const targetTable = this.tables.find(t => t.id === toTableId);
    if (!sourceTable || !sourceTable.currentOrderId || !targetTable) return;

    const orderId = sourceTable.currentOrderId;
    this.tables = this.tables.map(t => {
      if (t.id === fromTableId) return { ...t, status: 'AVAILABLE', currentOrderId: undefined, openedAt: undefined };
      if (t.id === toTableId) return { ...t, status: 'OCCUPIED', currentOrderId: orderId, openedAt: sourceTable.openedAt };
      return t;
    });
    this.orders = this.orders.map(o => o.id === orderId ? { ...o, tableId: toTableId, tableName: targetTable.name } : o);
  }

  // --- MENU ---
  async getMenuItems(): Promise<MenuItem[]> {
    return [...this.menuItems];
  }

  async getCategories(): Promise<Category[]> {
    return [...this.categories];
  }

  async addMenuItem(item: MenuItem): Promise<MenuItem> {
    this.menuItems = [item, ...this.menuItems];
    return item;
  }

  async updateMenuItem(id: string, updates: Partial<MenuItem>): Promise<MenuItem | null> {
    const idx = this.menuItems.findIndex(m => m.id === id);
    if (idx === -1) return null;
    this.menuItems[idx] = { ...this.menuItems[idx], ...updates };
    return this.menuItems[idx];
  }

  async deleteMenuItem(id: string): Promise<void> {
    this.menuItems = this.menuItems.filter(m => m.id !== id);
  }

  async toggleItemAvailability(id: string): Promise<void> {
    const item = this.menuItems.find(m => m.id === id);
    if (item) item.isAvailable = !item.isAvailable;
  }

  // --- INVENTORY ---
  async getIngredients(): Promise<Ingredient[]> {
    return [...this.ingredients];
  }

  async adjustIngredientStock(id: string, delta: number): Promise<void> {
    const ing = this.ingredients.find(i => i.id === id);
    if (ing) ing.currentStock = Math.max(0, ing.currentStock + delta);
  }

  async getWastageLogs(): Promise<WastageLog[]> {
    return [...this.wastageLogs];
  }

  async logWastage(log: Omit<WastageLog, 'id' | 'date'>): Promise<WastageLog> {
    const newLog: WastageLog = {
      ...log,
      id: `w-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    this.wastageLogs = [newLog, ...this.wastageLogs];
    const ing = this.ingredients.find(i => i.id === log.ingredientId);
    if (ing) ing.currentStock = Math.max(0, ing.currentStock - log.quantity);
    return newLog;
  }

  // --- EXPENSES ---
  async getExpenses(): Promise<Expense[]> {
    return [...this.expenses];
  }

  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    const newExp: Expense = { ...expense, id: `exp-${Date.now()}` };
    this.expenses = [newExp, ...this.expenses];
    return newExp;
  }

  async deleteExpense(id: string): Promise<void> {
    this.expenses = this.expenses.filter(e => e.id !== id);
  }

  // --- AI ADVISOR ---
  async getAIInsights(): Promise<AIAdvisorInsight[]> {
    return [...this.aiInsights];
  }

  // --- STAFF ---
  async getStaff(): Promise<StaffMember[]> {
    return [...this.staffList];
  }

  // --- SUPER ADMIN MULTI-TENANT ---
  async getRestaurants(): Promise<RestaurantTenant[]> {
    return [...this.restaurants];
  }

  async updateRestaurantStatus(id: string, status: RestaurantTenant['status']): Promise<void> {
    const rest = this.restaurants.find(r => r.id === id);
    if (rest) rest.status = status;
  }
}

export const restaurantApi = new RestaurantDatabaseService();
