import { Table, Ingredient, Expense, WastageLog, AIAdvisorInsight, StaffMember, RestaurantTenant } from '../types';

export const INITIAL_RESTAURANTS_MULTI_TENANT: RestaurantTenant[] = [
  {
    id: 'rest-001',
    name: 'Zaika Jung Cafe & Restaurant',
    tagline: 'Flavors that bring people together',
    cuisine: 'Hyderabadi Mughlai, Tandoor & Indo-Chinese',
    city: 'Hyderabad (Heritage Food Blvd)',
    ownerName: 'Naseer Ahmed',
    ownerEmail: 'naseer@zaikajung.com',
    phone: '9876543210',
    activeOrdersToday: 86,
    tablesCount: 20,
    plan: 'ENTERPRISE',
    status: 'ACTIVE',
    monthlyRevenue: 1245000,
    joinedDate: '2026-01-15',
    branches: [
      { id: 'b-1', restaurantId: 'rest-001', name: 'Main Heritage Boulevard', city: 'Hyderabad', address: 'Plot 42, Heritage Food Blvd', manager: 'Tariq Khan', phone: '9848022334', activeOrders: 86, monthlyRevenue: 1245000, tablesCount: 20, status: 'ACTIVE' }
    ]
  },
  {
    id: 'rest-002',
    name: 'Bawarchi Grand Biryani',
    tagline: 'Authentic Charcoal Dum Specialists',
    cuisine: 'Biryanis & Charcoal Grills',
    city: 'Secunderabad',
    ownerName: 'Vikram Sethi',
    ownerEmail: 'vikram@bawarchigrand.com',
    phone: '9700119988',
    activeOrdersToday: 114,
    tablesCount: 28,
    plan: 'ENTERPRISE',
    status: 'ACTIVE',
    monthlyRevenue: 1680000,
    joinedDate: '2026-02-01',
    branches: [
      { id: 'b-2', restaurantId: 'rest-002', name: 'RTC X Roads Branch', city: 'Secunderabad', address: 'Opposite Sapna Theatre', manager: 'Sunil Rao', phone: '9848099887', activeOrders: 64, monthlyRevenue: 980000, tablesCount: 16, status: 'ACTIVE' },
      { id: 'b-3', restaurantId: 'rest-002', name: 'HiTech City Branch', city: 'Hyderabad', address: 'Madhapur Main Road', manager: 'Kiran Kumar', phone: '9848099888', activeOrders: 50, monthlyRevenue: 700000, tablesCount: 12, status: 'ACTIVE' }
    ]
  },
  {
    id: 'rest-003',
    name: 'Peshawar Dastarkhwan',
    tagline: 'Royal Clay Tandoor & Nizami Curries',
    cuisine: 'North Indian & Mughlai',
    city: 'Bengaluru (Indiranagar)',
    ownerName: 'Feroz Khan',
    ownerEmail: 'feroz@peshawar.com',
    phone: '9900112233',
    activeOrdersToday: 52,
    tablesCount: 16,
    plan: 'PROFESSIONAL',
    status: 'ACTIVE',
    monthlyRevenue: 890000,
    joinedDate: '2026-03-10',
    branches: [
      { id: 'b-4', restaurantId: 'rest-003', name: '100ft Road Indiranagar', city: 'Bengaluru', address: '12th Main, 100ft Road', manager: 'Zubair Pasha', phone: '9900112234', activeOrders: 52, monthlyRevenue: 890000, tablesCount: 16, status: 'ACTIVE' }
    ]
  },
  {
    id: 'rest-004',
    name: 'Coastal Spice & Fish Handi',
    tagline: 'Fresh Catch Seafood & Grills',
    cuisine: 'Coastal Seafood & Mangalorean',
    city: 'Chennai',
    ownerName: 'Arunachalam S.',
    ownerEmail: 'arun@coastalspice.com',
    phone: '9444011223',
    activeOrdersToday: 38,
    tablesCount: 14,
    plan: 'STARTER',
    status: 'ACTIVE',
    monthlyRevenue: 540000,
    joinedDate: '2026-04-05',
    branches: [
      { id: 'b-5', restaurantId: 'rest-004', name: 'Besant Nagar Beach Road', city: 'Chennai', address: '4th Avenue, Besant Nagar', manager: 'Venkatesh', phone: '9444011224', activeOrders: 38, monthlyRevenue: 540000, tablesCount: 14, status: 'ACTIVE' }
    ]
  }
];

export const INITIAL_TABLES: Table[] = [
  { id: 'T-01', name: 'T01', capacity: 2, section: 'Main Hall', status: 'OCCUPIED', openedAt: '2026-08-24T22:40:00.000Z', currentOrderId: 'ord-101' },
  { id: 'T-02', name: 'T02', capacity: 4, section: 'Main Hall', status: 'PREPARING', openedAt: '2026-08-24T23:05:00.000Z', currentOrderId: 'ord-102' },
  { id: 'T-03', name: 'T03', capacity: 4, section: 'Main Hall', status: 'AVAILABLE' },
  { id: 'T-04', name: 'T04', capacity: 6, section: 'Main Hall', status: 'AVAILABLE' },
  { id: 'T-05', name: 'T05', capacity: 6, section: 'Main Hall', status: 'BILL_REQUESTED', openedAt: '2026-08-24T22:20:00.000Z', currentOrderId: 'ord-103' },
  { id: 'T-06', name: 'T06', capacity: 4, section: 'Main Hall', status: 'AVAILABLE' },
  { id: 'T-07', name: 'T07', capacity: 4, section: 'AC Dining', status: 'OCCUPIED', openedAt: '2026-08-24T23:15:00.000Z', currentOrderId: 'ord-104' },
  { id: 'T-08', name: 'T08', capacity: 4, section: 'AC Dining', status: 'AVAILABLE' },
  { id: 'T-09', name: 'T09', capacity: 6, section: 'AC Dining', status: 'AVAILABLE' },
  { id: 'T-10', name: 'T10', capacity: 8, section: 'AC Dining', status: 'AVAILABLE' },
  { id: 'T-11', name: 'T11', capacity: 8, section: 'Family Section', status: 'AVAILABLE' },
  { id: 'T-12', name: 'T12', capacity: 10, section: 'Family Section', status: 'AVAILABLE' },
  { id: 'T-13', name: 'T13', capacity: 4, section: 'Outdoor Terrace', status: 'AVAILABLE' },
  { id: 'T-14', name: 'T14', capacity: 4, section: 'Outdoor Terrace', status: 'AVAILABLE' },
];

export const INITIAL_INGREDIENTS: Ingredient[] = [
  { id: 'ing-chicken', name: 'Fresh Chicken', category: 'MEAT', unit: 'kg', currentStock: 18.0, minThreshold: 10, costPerUnit: 180, lastRestocked: '2026-08-24T09:00:00.000Z' },
  { id: 'ing-mutton', name: 'Baby Goat Mutton', category: 'MEAT', unit: 'kg', currentStock: 7.2, minThreshold: 8, costPerUnit: 720, lastRestocked: '2026-08-23T10:00:00.000Z' },
  { id: 'ing-rice', name: 'Basmati Rice (Classic)', category: 'GRAINS_FLOUR', unit: 'kg', currentStock: 8.0, minThreshold: 25, costPerUnit: 100, lastRestocked: '2026-08-20T14:00:00.000Z' },
  { id: 'ing-oil', name: 'Sunflower Cooking Oil', category: 'SPICES_OILS', unit: 'liters', currentStock: 3.0, minThreshold: 10, costPerUnit: 140, lastRestocked: '2026-08-22T11:00:00.000Z' },
  { id: 'ing-paneer', name: 'Malai Paneer', category: 'DAIRY', unit: 'kg', currentStock: 2.0, minThreshold: 5, costPerUnit: 340, lastRestocked: '2026-08-24T08:30:00.000Z' },
  { id: 'ing-butter-cream', name: 'Amul Butter & Cream', category: 'DAIRY', unit: 'kg', currentStock: 6.0, minThreshold: 5, costPerUnit: 480, lastRestocked: '2026-08-23T11:30:00.000Z' },
  { id: 'ing-onions', name: 'Red Onions', category: 'VEGETABLES', unit: 'kg', currentStock: 35.0, minThreshold: 20, costPerUnit: 35, lastRestocked: '2026-08-24T08:00:00.000Z' },
  { id: 'ing-tomatoes', name: 'Ripe Red Tomatoes', category: 'VEGETABLES', unit: 'kg', currentStock: 8.0, minThreshold: 15, costPerUnit: 40, lastRestocked: '2026-08-24T08:00:00.000Z' },
  { id: 'ing-spices', name: 'Potli Biryani Spices', category: 'SPICES_OILS', unit: 'kg', currentStock: 6.5, minThreshold: 3, costPerUnit: 600, lastRestocked: '2026-08-18T10:00:00.000Z' },
  { id: 'ing-packaging', name: 'Handi Packaging Boxes', category: 'PACKAGING', unit: 'packs', currentStock: 180, minThreshold: 50, costPerUnit: 12, lastRestocked: '2026-08-21T16:00:00.000Z' }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'exp-1', title: 'Daily Chicken & Mutton Procurement', category: 'INGREDIENTS', amount: 8400, date: '2026-08-24', paymentMethod: 'UPI', notes: 'Supplier: National Poultry' },
  { id: 'exp-2', title: 'Kitchen Staff Shift Advance', category: 'STAFF_PAYROLL', amount: 5000, date: '2026-08-24', paymentMethod: 'BANK_TRANSFER', notes: 'Daily cook wages' },
  { id: 'exp-3', title: 'Commercial LPG Cylinder', category: 'GAS', amount: 2100, date: '2026-08-24', paymentMethod: 'UPI', notes: 'Indane 19kg' },
  { id: 'exp-4', title: 'Fresh Dairy & Cream Supply', category: 'INGREDIENTS', amount: 2800, date: '2026-08-24', paymentMethod: 'UPI', notes: 'Heritage Dairy' },
  { id: 'exp-5', title: 'Takeaway Meal Packaging', category: 'PACKAGING', amount: 2310, date: '2026-08-24', paymentMethod: 'CASH', notes: 'Eco Boxes' }
];

export const INITIAL_WASTAGE_LOGS: WastageLog[] = [
  { id: 'w-1', date: '2026-08-24', ingredientId: 'ing-paneer', ingredientName: 'Malai Paneer', quantity: 0.8, unit: 'kg', cost: 272, reason: 'PREP_ERROR', reportedBy: 'Chef Farhan' },
  { id: 'w-2', date: '2026-08-24', ingredientId: 'ing-tomatoes', ingredientName: 'Tomatoes', quantity: 3.5, unit: 'kg', cost: 140, reason: 'SPOILED', reportedBy: 'Stores Incharge' },
  { id: 'w-3', date: '2026-08-24', ingredientId: 'ing-chicken', ingredientName: 'Fresh Chicken', quantity: 1.2, unit: 'kg', cost: 216, reason: 'LEFTOVER', reportedBy: 'Closing Shift' }
];

export const INITIAL_AI_INSIGHTS: AIAdvisorInsight[] = [
  {
    id: 'ai-1',
    type: 'COST_WARNING',
    title: 'Poultry Cost Alert',
    headlineMetric: 'Chicken dishes generated 64% of today revenue. Chicken cost increased 7.8% this week.',
    details: 'Wholesale chicken prices rose from ₹165/kg to ₹180/kg. Review portion sizes and supplier pricing.',
    reasons: [
      'Wholesale raw chicken increased ₹15/kg across local Mandi',
      'High volume Single Biryani portion share grew to 48%',
      'Butter Chicken gravy portioning exceeded target by 35ml per portion'
    ],
    recommendation: 'Standardize kitchen ladles for gravy and bundle Biryani with high-margin appetizers (Chicken 65, Shawarma).',
    estimatedImpact: '+₹18,500 monthly profit recovery',
    metricType: 'FOOD_COST',
    timestamp: 'Today, 21:00'
  },
  {
    id: 'ai-2',
    type: 'OPPORTUNITY',
    title: 'Margin Opportunity',
    headlineMetric: 'Chicken 65 & Malai Tikka carry 62% Gross Margin',
    details: 'Appetizers represent only 18% of QR basket additions. Promoting starters during table seating yields ₹155 incremental contribution per order.',
    reasons: [
      'Customers ordering Biryani rarely browse starter categories without a direct prompt',
      'Average order prep time is 16 mins; appetizers reduce perceived wait time'
    ],
    recommendation: 'Train floor captains to suggest Tandoori starters within 3 minutes of guest arrival.',
    estimatedImpact: '+₹32,000 monthly incremental revenue',
    metricType: 'PROFIT',
    timestamp: 'Today, 18:30'
  },
  {
    id: 'ai-3',
    type: 'PREP_RECOMMENDATION',
    title: 'Tomorrow Dum Prep Forecast',
    headlineMetric: 'Prepare 28kg Biryani Handi by 12:45 PM for Tuesday Lunch',
    details: 'Based on Tuesday office traffic patterns, prepare 18kg batch at 11:30 AM and 10kg at 1:15 PM to eliminate evening leftover wastage.',
    reasons: [
      'Mid-week corporate lunch rush demands 45 Single Biryanis between 1:00 PM and 2:30 PM',
      'Mutton Biryani demand is 22% lower on Tuesdays compared to weekends'
    ],
    recommendation: 'Schedule two-batch dum firing instead of one massive morning handi.',
    estimatedImpact: 'Reduces overnight meat loss by ₹1,800/day',
    metricType: 'PREPARATION',
    timestamp: 'Today, 21:30'
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  { id: 'st-1', name: 'Naseer Ahmed', role: 'OWNER', phone: '9876543210', active: true, pin: '1111', shift: 'FULL_DAY' },
  { id: 'st-2', name: 'Tariq Khan (Manager)', role: 'MANAGER', phone: '9848022334', active: true, pin: '2222', shift: 'FULL_DAY' },
  { id: 'st-3', name: 'Imran (Cashier)', role: 'CASHIER', phone: '9700112233', active: true, pin: '3333', shift: 'EVENING' },
  { id: 'st-4', name: 'Chef Farhan (Head Chef)', role: 'KITCHEN', phone: '9123456780', active: true, pin: '4444', shift: 'FULL_DAY' },
  { id: 'st-5', name: 'Sameer (Floor Captain)', role: 'WAITER', phone: '9001122334', active: true, pin: '5555', shift: 'EVENING' },
];
