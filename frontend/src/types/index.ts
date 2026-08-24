export type Role = 'OWNER' | 'MANAGER' | 'CASHIER' | 'WAITER' | 'KITCHEN';

export type FoodType = 'VEG' | 'NON_VEG' | 'EGG';

export type OrderStatus = 'NEW' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'SERVED' | 'COMPLETED' | 'CANCELLED';

export type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';

export type PaymentStatus = 'UNPAID' | 'BILL_REQUESTED' | 'PAID' | 'REFUNDED';

export type PaymentMethod = 'CASH' | 'UPI' | 'CARD' | 'SPLIT';

export type TableStatus = 'AVAILABLE' | 'OCCUPIED' | 'ORDERING' | 'PREPARING' | 'BILL_REQUESTED' | 'PAYMENT_PENDING';

export interface RestaurantBranch {
  id: string;
  restaurantId: string;
  name: string;
  city: string;
  address: string;
  manager: string;
  phone: string;
  activeOrders: number;
  monthlyRevenue: number;
  tablesCount: number;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface RestaurantTenant {
  id: string; // e.g. "rest-001"
  name: string;
  tagline: string;
  cuisine: string;
  city: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  activeOrdersToday: number;
  tablesCount: number;
  plan: 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';
  status: 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'REJECTED';
  monthlyRevenue: number;
  joinedDate: string;
  branches: RestaurantBranch[];
}

export interface Supplier {
  id: string;
  restaurantId: string;
  name: string;
  category: string;
  phone: string;
  contactPerson: string;
  productsSupplied: string[];
  totalPurchases: number;
  outstandingBalance: number;
  lastPurchaseDate: string;
}

export interface OfferCoupon {
  id: string;
  restaurantId: string;
  code: string;
  title: string;
  type: 'PERCENTAGE' | 'FIXED' | 'HAPPY_HOUR' | 'COMBO';
  value: number; // e.g. 15 for 15% or 100 for ₹100
  minOrderValue: number;
  maxDiscount: number;
  startDate: string;
  endDate: string;
  applicableCategories: string[];
  status: 'ACTIVE' | 'EXPIRED' | 'SCHEDULED';
  timesUsed: number;
}

export interface CustomerReview {
  id: string;
  restaurantId: string;
  customerName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
  orderNumber: string;
  orderedDishes: string[];
  response?: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  userRole: string;
  action: string;
  resource: string;
  ipAddress: string;
  status: 'SUCCESS' | 'FAILED' | 'WARNING';
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'RESTAURANT_OWNER' | 'BRANCH_MANAGER' | 'STAFF' | 'CUSTOMER';
  restaurantId?: string;
  restaurantName?: string;
  phone: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'INVITED';
  lastActive: string;
  joinedDate: string;
}

export interface DishVariant {
  id: string;
  name: string;
  price: number;
}

export interface DishAddon {
  id: string;
  name: string;
  price: number;
}

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  cost: number;
}

export interface MenuItem {
  id: string;
  restaurantId?: string;
  name: string;
  category: string;
  description: string;
  price: number;
  variants?: DishVariant[];
  addons?: DishAddon[];
  foodType: FoodType;
  spiceLevel: 0 | 1 | 2 | 3;
  isAvailable: boolean;
  isBestseller?: boolean;
  prepTimeMinutes: number;
  image: string;
  recipe?: RecipeIngredient[];
  estimatedCost?: number;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  order: number;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  selectedVariant?: DishVariant;
  selectedAddons?: DishAddon[];
  foodType: FoodType;
  specialInstructions?: string;
  image?: string;
}

export interface OrderItem extends CartItem {
  status?: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED';
}

export interface Order {
  id: string;
  restaurantId?: string;
  branchId?: string;
  orderNumber: string;
  tableId?: string;
  tableName?: string;
  customerName?: string;
  customerPhone?: string;
  orderType: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  serviceCharge?: number;
  total: number;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  updatedAt: string;
  specialNotes?: string;
  waiterId?: string;
}

export interface Table {
  id: string;
  restaurantId?: string;
  name: string;
  capacity: number;
  section: 'AC Dining' | 'Main Hall' | 'Family Section' | 'Outdoor Terrace';
  status: TableStatus;
  currentOrderId?: string;
  activeOrder?: Order;
  assignedWaiter?: string;
  openedAt?: string;
}

export interface Ingredient {
  id: string;
  restaurantId?: string;
  name: string;
  category: 'MEAT' | 'DAIRY' | 'VEGETABLES' | 'SPICES_OILS' | 'GRAINS_FLOUR' | 'PACKAGING' | 'BEVERAGES';
  unit: 'kg' | 'g' | 'liters' | 'ml' | 'packs' | 'pcs';
  currentStock: number;
  minThreshold: number;
  costPerUnit: number;
  supplierId?: string;
  supplierName?: string;
  lastRestocked?: string;
}

export interface Expense {
  id: string;
  restaurantId?: string;
  title: string;
  category: 'STAFF_PAYROLL' | 'RENT' | 'ELECTRICITY' | 'GAS' | 'INGREDIENTS' | 'PACKAGING' | 'MAINTENANCE' | 'OTHER';
  amount: number;
  date: string;
  paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'UPI';
  notes?: string;
  invoiceNumber?: string;
}

export interface WastageLog {
  id: string;
  restaurantId?: string;
  date: string;
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  cost: number;
  reason: 'EXPIRED' | 'SPOILED' | 'PREP_ERROR' | 'LEFTOVER';
  reportedBy: string;
}

export interface AIAdvisorInsight {
  id: string;
  type: 'ALERT' | 'OPPORTUNITY' | 'COST_WARNING' | 'PREP_RECOMMENDATION';
  title: string;
  headlineMetric: string;
  details: string;
  reasons: string[];
  recommendation: string;
  estimatedImpact: string;
  metricType: 'PROFIT' | 'FOOD_COST' | 'WASTAGE' | 'PREPARATION';
  timestamp: string;
}

export interface StaffMember {
  id: string;
  restaurantId?: string;
  name: string;
  role: Role;
  phone: string;
  active: boolean;
  pin: string;
  shift: 'MORNING' | 'EVENING' | 'FULL_DAY';
}
