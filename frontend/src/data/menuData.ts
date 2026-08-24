import { Category, MenuItem } from '../types';

export const RESTAURANT_INFO = {
  name: 'Zaika Jung Cafe & Restaurant',
  tagline: 'Flavors that bring people together',
  subTagline: 'Good Food • Good Mood • Good Times',
  phone: '98765 43210',
  address: 'Plot 42, Heritage Food Boulevard, Hyderabad',
  fssaiLicense: '13622011000489',
  gstin: '36AAACZ1234F1Z8',
  timing: '11:30 AM - 11:30 PM',
  currency: '₹',
  gstRate: 0.05, // 5% GST
};

export const MENU_CATEGORIES: Category[] = [
  { id: 'biryani', name: "Biryani's", order: 1 },
  { id: 'chinese-starters', name: 'Chinese Starters', order: 2 },
  { id: 'tandoori-kebabs', name: 'Tandoori Kebabs', order: 3 },
  { id: 'chicken-curries', name: 'Chicken Curries', order: 4 },
  { id: 'mutton-curries', name: 'Mutton Curries', order: 5 },
  { id: 'main-courses-veg', name: 'Main Courses (Veg & Dal)', order: 6 },
  { id: 'sea-foods', name: 'Sea Foods', order: 7 },
  { id: 'fish-prawn-curries', name: 'Fish & Prawn Curries', order: 8 },
  { id: 'shawarma-grill', name: 'Shawarma & Grill', order: 9 },
  { id: 'fried-rice-noodles', name: 'Fried Rice & Noodles', order: 10 },
  { id: 'rotis-breads', name: "Roti's & Breads", order: 11 },
  { id: 'egg-curries', name: 'Egg Curries', order: 12 },
  { id: 'soups', name: 'Soups', order: 13 },
  { id: 'salads-papads', name: 'Salads & Papads', order: 14 },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // --- BIRYANI'S ---
  {
    id: 'bir-1',
    name: 'Veg Biryani',
    category: 'biryani',
    description: 'Fragrant basmati rice cooked with garden-fresh vegetables, saffron, and aromatic Zaika spices. Served with Mirchi Ka Salan & Raita.',
    price: 130,
    foodType: 'VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: false,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 55,
    recipe: [
      { ingredientId: 'ing-rice', ingredientName: 'Basmati Rice', quantity: 0.25, unit: 'kg', cost: 25 },
      { ingredientId: 'ing-veg', ingredientName: 'Mixed Vegetables & Paneer', quantity: 0.15, unit: 'kg', cost: 18 },
      { ingredientId: 'ing-spices', ingredientName: 'Zaika Biryani Masala & Saffron', quantity: 0.02, unit: 'kg', cost: 8 },
      { ingredientId: 'ing-oil', ingredientName: 'Pure Ghee & Oil', quantity: 0.03, unit: 'liters', cost: 4 }
    ]
  },
  {
    id: 'bir-2',
    name: 'Egg Biryani',
    category: 'biryani',
    description: 'Slow-cooked dum biryani rice layered with crispy seasoned boiled eggs and caramelised onions.',
    price: 140,
    foodType: 'EGG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: false,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'var-egg-single', name: 'Single (2 Eggs)', price: 140 },
      { id: 'var-egg-full', name: 'Full (4 Eggs)', price: 240 }
    ],
    estimatedCost: 65
  },
  {
    id: 'bir-3',
    name: 'Chicken Biryani Single',
    category: 'biryani',
    description: 'Hyderabadi authentic single portion dum biryani with 1 succulent chicken piece, boiled egg, mirchi ka salan, and onion raita.',
    price: 180,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    addons: [
      { id: 'add-extra-salan', name: 'Extra Mirchi Ka Salan (150ml)', price: 25 },
      { id: 'add-extra-raita', name: 'Extra Mint Raita (150ml)', price: 20 },
      { id: 'add-extra-egg', name: 'Extra Masala Boiled Egg', price: 15 }
    ],
    estimatedCost: 82,
    recipe: [
      { ingredientId: 'ing-chicken', ingredientName: 'Fresh Chicken', quantity: 0.25, unit: 'kg', cost: 45 },
      { ingredientId: 'ing-rice', ingredientName: 'Long Grain Basmati', quantity: 0.25, unit: 'kg', cost: 25 },
      { ingredientId: 'ing-oil', ingredientName: 'Pure Desi Ghee & Oil', quantity: 0.03, unit: 'liters', cost: 6 },
      { ingredientId: 'ing-spices', ingredientName: 'Secret Potli Spices', quantity: 0.01, unit: 'kg', cost: 6 }
    ]
  },
  {
    id: 'bir-4',
    name: 'Chicken Biryani Full',
    category: 'biryani',
    description: 'Full rich dum biryani cooked on charcoal embers with 2 tender large chicken cuts and boiled egg.',
    price: 300,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 135
  },
  {
    id: 'bir-5',
    name: 'Chicken Biryani Special',
    category: 'biryani',
    description: 'Chef signature special biryani with boneless juicy chicken 65 pieces placed atop fragrant aromatic dum rice.',
    price: 380,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 165
  },
  {
    id: 'bir-6',
    name: 'Chicken Biryani Family Pack',
    category: 'biryani',
    description: 'Serves 3-4 people. Served in a grand handi with 4 chicken pieces, 2 boiled eggs, Chicken 65 starter bonus, double salan & raita.',
    price: 700,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 310
  },
  {
    id: 'bir-7',
    name: 'Chicken Biryani Jumbo Pack',
    category: 'biryani',
    description: 'Grand feast serving 5-6 people. Includes 6 chicken cuts, 4 eggs, Chicken Majestic starter, large sweets, and sides.',
    price: 880,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 22,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 395
  },
  {
    id: 'bir-8',
    name: 'Chicken 65 Special Biryani',
    category: 'biryani',
    description: 'Spicy crispy Chicken 65 cubes tossed in curry leaves & green chilies, mixed into rich saffron rice.',
    price: 300,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 16,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 125
  },
  {
    id: 'bir-9',
    name: 'Mutton Biryani Single',
    category: 'biryani',
    description: 'Tender baby mutton chunk simmered in rich spices and layered with fragrant basmati dum rice.',
    price: 180,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 95
  },
  {
    id: 'bir-10',
    name: 'Mutton Biryani Full',
    category: 'biryani',
    description: 'Classic royal mutton dum biryani with multiple melt-in-mouth mutton cuts cooked to perfection.',
    price: 350,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 175
  },
  {
    id: 'bir-11',
    name: 'Special Mutton Biryani',
    category: 'biryani',
    description: 'Generous portions of succulent mutton boti and bone-marrow cuts seasoned with saffron and royal spices.',
    price: 440,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 215
  },
  {
    id: 'bir-12',
    name: 'Mutton Biryani Family Pack',
    category: 'biryani',
    description: 'Serves 3-4 hungry guests. Handi dum mutton biryani with Mutton fry starter & double accompaniments.',
    price: 750,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 25,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 360
  },
  {
    id: 'bir-13',
    name: 'Mutton Biryani Jumbo Pack',
    category: 'biryani',
    description: 'Grand feast for 5-6 guests with rich mutton cuts, appetizers, and special desserts.',
    price: 990,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 25,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 480
  },

  // --- CHINESE STARTERS ---
  {
    id: 'cs-1',
    name: 'Veg Manchurian (Dry / Wet)',
    category: 'chinese-starters',
    description: 'Crispy minced vegetable balls tossed in ginger, garlic, soya sauce, and spring onions.',
    price: 220,
    foodType: 'VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 14,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'vm-dry', name: 'Dry Crispy', price: 220 },
      { id: 'vm-wet', name: 'Gravy / Wet', price: 240 }
    ],
    estimatedCost: 75
  },
  {
    id: 'cs-2',
    name: 'Paneer Manchurian / Chilly / 65',
    category: 'chinese-starters',
    description: 'Fresh cottage cheese cubes tossed with bell peppers, green chilies, and fiery Indo-Chinese spices.',
    price: 280,
    foodType: 'VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'pan-chilly', name: 'Chilly Paneer', price: 280 },
      { id: 'pan-65', name: 'Paneer 65', price: 280 },
      { id: 'pan-manch', name: 'Paneer Manchurian', price: 280 }
    ],
    estimatedCost: 110
  },
  {
    id: 'cs-3',
    name: 'Dragon Paneer / Majestic',
    category: 'chinese-starters',
    description: 'Crispy paneer strips stir-fried in a spicy cashew nut and fiery dragon sauce.',
    price: 280,
    foodType: 'VEG',
    spiceLevel: 3,
    isAvailable: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 115
  },
  {
    id: 'cs-4',
    name: 'Chicken 65',
    category: 'chinese-starters',
    description: 'World-famous spicy, deep-fried chicken morsels tempered with curry leaves, yogurt, and green chilies.',
    price: 180,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'c65-single', name: 'Single Portion', price: 180 },
      { id: 'c65-full', name: 'Full Portion', price: 280 }
    ],
    estimatedCost: 80
  },
  {
    id: 'cs-5',
    name: 'Chicken Majestic',
    category: 'chinese-starters',
    description: 'Hyderabadi restaurant staple: thin dry chicken tenders tossed in mint, coriander, green chilies, and yogurt sauce.',
    price: 280,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 16,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 118
  },
  {
    id: 'cs-6',
    name: 'Chicken Drum Stick (4 Pcs)',
    category: 'chinese-starters',
    description: 'Juicy chicken drumsticks marinated in aromatic spices and crisp fried with garlic dip.',
    price: 180,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'cds-single', name: '4 Pieces', price: 180 },
      { id: 'cds-full', name: '8 Pieces', price: 280 }
    ],
    estimatedCost: 90
  },
  {
    id: 'cs-7',
    name: 'Chicken Lollipop (Dry / Saucy)',
    category: 'chinese-starters',
    description: 'Crisp frenched chicken winglets seasoned and fried, served with hot Schezwan dipping sauce.',
    price: 280,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 16,
    image: 'https://images.unsplash.com/photo-1527477321055-43615862e771?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 115
  },
  {
    id: 'cs-8',
    name: 'Dragon Chicken',
    category: 'chinese-starters',
    description: 'Crunchy chicken batons tossed in red chili paste, cashew nuts, and sweet-spicy dark sauce.',
    price: 280,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    prepTimeMinutes: 16,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 120
  },

  // --- TANDOORI KEBABS ---
  {
    id: 'tk-1',
    name: 'Tandoori Chicken',
    category: 'tandoori-kebabs',
    description: 'Classic clay-oven roasted chicken marinated in strained yogurt, Kashmiri deghi mirch, and mustard oil.',
    price: 220,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 22,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'tc-half', name: 'Half (2 Pcs)', price: 220 },
      { id: 'tc-full', name: 'Full (4 Pcs)', price: 400 }
    ],
    estimatedCost: 130
  },
  {
    id: 'tk-2',
    name: 'Chicken Tikka',
    category: 'tandoori-kebabs',
    description: 'Boneless tender chicken skewers charred to perfection in tandoor with onions and bell peppers.',
    price: 220,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'ct-half', name: 'Half (6 Pcs)', price: 220 },
      { id: 'ct-full', name: 'Full (12 Pcs)', price: 400 }
    ],
    estimatedCost: 110
  },
  {
    id: 'tk-3',
    name: 'Chicken Malai Tikka',
    category: 'tandoori-kebabs',
    description: 'Melt-in-mouth chicken chunks marinated in rich malai cream, cashew paste, cheese, and cardamom.',
    price: 220,
    foodType: 'NON_VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'cmt-half', name: 'Half (6 Pcs)', price: 220 },
      { id: 'cmt-full', name: 'Full (12 Pcs)', price: 400 }
    ],
    estimatedCost: 125
  },
  {
    id: 'tk-4',
    name: 'Tangdi Kebab',
    category: 'tandoori-kebabs',
    description: 'Spiced marinated chicken drumsticks slow-roasted over fragrant coals.',
    price: 220,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'tk-half', name: 'Half (2 Pcs)', price: 220 },
      { id: 'tk-full', name: 'Full (4 Pcs)', price: 400 }
    ],
    estimatedCost: 120
  },

  // --- CHICKEN CURRIES ---
  {
    id: 'cc-1',
    name: 'Butter Chicken',
    category: 'chicken-curries',
    description: 'Tandoori chicken simmered in a luscious, velvety tomato, butter, and cashew nut gravy with dried fenugreek leaves.',
    price: 300,
    foodType: 'NON_VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 130,
    recipe: [
      { ingredientId: 'ing-chicken', ingredientName: 'Chicken Tikka', quantity: 0.3, unit: 'kg', cost: 55 },
      { ingredientId: 'ing-butter-cream', ingredientName: 'Amul Butter & Cream', quantity: 0.1, unit: 'kg', cost: 35 },
      { ingredientId: 'ing-tomato-cashew', ingredientName: 'Makhani Cashew Gravy', quantity: 0.25, unit: 'liters', cost: 28 },
      { ingredientId: 'ing-spices', ingredientName: 'Kasuri Methi & Garam Masala', quantity: 0.01, unit: 'kg', cost: 12 }
    ]
  },
  {
    id: 'cc-2',
    name: 'Chicken Tikka Masala',
    category: 'chicken-curries',
    description: 'Smoky grilled chicken tikka cubes tossed in a robust, spiced onion-tomato masala gravy.',
    price: 350,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 145
  },
  {
    id: 'cc-3',
    name: 'Hyderabadi Chicken',
    category: 'chicken-curries',
    description: 'Traditional Nizami chicken curry cooked with roasted coconut, poppy seeds, and whole spices.',
    price: 300,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 120
  },
  {
    id: 'cc-4',
    name: 'Salar Jung Spl. Jungli Chicken',
    category: 'chicken-curries',
    description: 'House signature specialty: Whole country chicken slow cooked in a rich handi reduction with whole red chilies and garlic pods.',
    price: 650,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 25,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 260
  },

  // --- MUTTON CURRIES ---
  {
    id: 'mc-1',
    name: 'Bhuna Gosht Kali Mirch',
    category: 'mutton-curries',
    description: 'Slow-roasted tender mutton dry gravy heavily tempered with freshly crushed black peppercorns and curry leaves.',
    price: 380,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 22,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae7be?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 185
  },
  {
    id: 'mc-2',
    name: 'Masala Mutton',
    category: 'mutton-curries',
    description: 'Classic hearty mutton curry with a thick caramelized onion and ginger-garlic gravy.',
    price: 350,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae7be?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 170
  },
  {
    id: 'mc-3',
    name: 'Dum Ka Mutton',
    category: 'mutton-curries',
    description: 'Nizami royal recipe: Boneless mutton pieces marinated in curd and dry fruits, dum-cooked in a sealed clay pot.',
    price: 350,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 22,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae7be?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 180
  },

  // --- MAIN COURSES (VEG & DAL) ---
  {
    id: 'mv-1',
    name: 'Paneer Butter Masala',
    category: 'main-courses-veg',
    description: 'Rich and creamy curry made with fresh cottage cheese cubes simmered in spiced tomato and butter gravy.',
    price: 280,
    foodType: 'VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 16,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 110
  },
  {
    id: 'mv-2',
    name: 'Kaju Paneer',
    category: 'main-courses-veg',
    description: 'Roasted cashew nuts and paneer cubes cooked in a royal cashew cream sauce.',
    price: 280,
    foodType: 'VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 125
  },
  {
    id: 'mv-3',
    name: 'Dal Tadka',
    category: 'main-courses-veg',
    description: 'Yellow lentils tempered with ghee, cumin seeds, garlic, dried red chilies, and asafoetida.',
    price: 180,
    foodType: 'VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 45
  },

  // --- SHAWARMA & GRILL ---
  {
    id: 'sg-1',
    name: 'Chicken Shawarma',
    category: 'shawarma-grill',
    description: 'Spiced grilled chicken shavings rolled in soft rumali bread with garlic toum mayonnaise and pickled cucumbers.',
    price: 120,
    foodType: 'NON_VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 8,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 45
  },
  {
    id: 'sg-2',
    name: 'Spl. Cheese Chicken Shawarma',
    category: 'shawarma-grill',
    description: 'Loaded with melted mozzarella, grilled chicken shavings, pickled veggies, and signature garlic spread.',
    price: 160,
    foodType: 'NON_VEG',
    spiceLevel: 1,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 10,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 65
  },
  {
    id: 'sg-3',
    name: 'Grill Chicken',
    category: 'shawarma-grill',
    description: 'Charcoal roasted rotisserie chicken with crisp golden skin and juicy interior. Served with kuboos & garlic dip.',
    price: 220,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 20,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&auto=format&fit=crop&q=80',
    variants: [
      { id: 'gc-half', name: 'Half Chicken', price: 220 },
      { id: 'gc-full', name: 'Full Chicken', price: 400 }
    ],
    estimatedCost: 120
  },

  // --- ROTI'S & BREADS ---
  {
    id: 'rb-1',
    name: 'Butter Naan',
    category: 'rotis-breads',
    description: 'Clay-oven baked leavened bread brushed generously with pure butter.',
    price: 35,
    foodType: 'VEG',
    spiceLevel: 0,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 6,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 10
  },
  {
    id: 'rb-2',
    name: 'Garlic Naan',
    category: 'rotis-breads',
    description: 'Fresh tandoori naan topped with roasted minced garlic, fresh coriander, and melted butter.',
    price: 50,
    foodType: 'VEG',
    spiceLevel: 0,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 6,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 14
  },
  {
    id: 'rb-3',
    name: 'Rumali Roti',
    category: 'rotis-breads',
    description: 'Handkerchief-thin, soft traditional bread tossed over an inverted domed kadhai.',
    price: 70,
    foodType: 'VEG',
    spiceLevel: 0,
    isAvailable: true,
    prepTimeMinutes: 6,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 18
  },

  // --- FRIED RICE & NOODLES ---
  {
    id: 'fr-1',
    name: 'Veg Schezwan Fried Rice',
    category: 'fried-rice-noodles',
    description: 'Wok-tossed basmati rice with crunchy vegetables and spicy Schezwan sauce.',
    price: 160,
    foodType: 'VEG',
    spiceLevel: 3,
    isAvailable: true,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 50
  },
  {
    id: 'fr-2',
    name: 'Veg Hakka Noodles',
    category: 'fried-rice-noodles',
    description: 'Boiled noodles tossed in a scorching wok with shredded cabbage, capsicum, and light soy sauce.',
    price: 160,
    foodType: 'VEG',
    spiceLevel: 1,
    isAvailable: true,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 48
  },

  // --- SEA FOODS ---
  {
    id: 'sf-1',
    name: 'Fish 65 / Chilly Fish',
    category: 'sea-foods',
    description: 'Tender fresh fish fillets spiced, batter coated, and crisp fried with curry leaves and green chilies.',
    price: 360,
    foodType: 'NON_VEG',
    spiceLevel: 3,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 160
  },
  {
    id: 'sf-2',
    name: 'Loose Prawns / Prawns 65',
    category: 'sea-foods',
    description: 'Plump coastal prawns marinated with aromatic spices and flash fried for a golden crunch.',
    price: 380,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    isBestseller: true,
    prepTimeMinutes: 18,
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 190
  },

  // --- SOUPS ---
  {
    id: 'sp-1',
    name: 'Chicken Manchow Soup',
    category: 'soups',
    description: 'Spicy and tangy dark chicken broth loaded with finely chopped chicken, garlic, mushrooms, and topped with crisp noodles.',
    price: 120,
    foodType: 'NON_VEG',
    spiceLevel: 2,
    isAvailable: true,
    prepTimeMinutes: 10,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 35
  },
  {
    id: 'sp-2',
    name: 'Tomato Soup',
    category: 'soups',
    description: 'Silky ripe tomato puree finished with butter, cream, and crunchy herb croutons.',
    price: 100,
    foodType: 'VEG',
    spiceLevel: 0,
    isAvailable: true,
    prepTimeMinutes: 10,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop&q=80',
    estimatedCost: 28
  }
];
