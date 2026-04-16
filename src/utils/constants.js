export const USER_TYPES = {
  ADMIN: 'admin',
  USER: 'user'
};

export const VIEW_MODES = {
  PRODUCTS: 'products',
  CART: 'cart'
};

export const ADMIN_VIEWS = {
  OVERVIEW: 'overview',
  ACTIVITIES: 'activities'
};

export const CATEGORIES = {
  ALL: 'all',
  GROCERY: 'grocery',
  ELECTRONICS: 'electronics'
};

export const URGENCY_LEVELS = {
  URGENT: 'urgent',
  MEDIUM: 'medium',
  LOW: 'low'
};

export const VOICE_COMMANDS = [
  'add wireless headphones to cart',
  'add 3 apples to cart',
  'add 2 headphones to cart',
  'show me electronics',
  'search for milk',
  'what are your recommendations',
  'show my cart',
  'list all products',
  'what is the price of headphones',
  'is milk in stock',
  'tell me about the smart watch',
  'remove apples from cart',
  'clear my cart',
  'what is my cart total',
  'show me product reviews',
  'compare headphones and earbuds',
  'show my order history',
  'filter by grocery',
  'logout'
];

export const PRICING_CONFIG = {
  HIGH_DEMAND_THRESHOLD: 90,
  HIGH_DEMAND_MULTIPLIER: 0.15,
  MEDIUM_DEMAND_THRESHOLD: 80,
  MEDIUM_DEMAND_MULTIPLIER: 0.10,
  LOW_DEMAND_THRESHOLD: 50,
  LOW_DEMAND_MULTIPLIER: -0.10,
  LOW_STOCK_THRESHOLD: 30,
  LOW_STOCK_MULTIPLIER: 0.08,
  HIGH_STOCK_THRESHOLD: 150,
  HIGH_STOCK_MULTIPLIER: -0.05,
  PEAK_HOUR_START: 17,
  PEAK_HOUR_END: 20,
  PEAK_HOUR_MULTIPLIER: 0.05
};

export const RESTOCKING_CONFIG = {
  REORDER_BUFFER_DAYS: 7,
  RECOMMENDED_SUPPLY_DAYS: 14,
  URGENT_THRESHOLD_DAYS: 3,
  MEDIUM_THRESHOLD_DAYS: 7
};