import { PRICING_CONFIG } from '../utils/constants.js';

export const applyDynamicPricing = (products) => {
  return products.map(product => {
    let priceMultiplier = 1;
    
    // Demand-based pricing
    if (product.demand > PRICING_CONFIG.HIGH_DEMAND_THRESHOLD) {
      priceMultiplier += PRICING_CONFIG.HIGH_DEMAND_MULTIPLIER;
    } else if (product.demand > PRICING_CONFIG.MEDIUM_DEMAND_THRESHOLD) {
      priceMultiplier += PRICING_CONFIG.MEDIUM_DEMAND_MULTIPLIER;
    } else if (product.demand < PRICING_CONFIG.LOW_DEMAND_THRESHOLD) {
      priceMultiplier += PRICING_CONFIG.LOW_DEMAND_MULTIPLIER;
    }
    
    // Stock-based pricing
    if (product.stock < PRICING_CONFIG.LOW_STOCK_THRESHOLD) {
      priceMultiplier += PRICING_CONFIG.LOW_STOCK_MULTIPLIER;
    } else if (product.stock > PRICING_CONFIG.HIGH_STOCK_THRESHOLD) {
      priceMultiplier += PRICING_CONFIG.HIGH_STOCK_MULTIPLIER;
    }
    
    // Time-based pricing
    const hour = new Date().getHours();
    if (hour >= PRICING_CONFIG.PEAK_HOUR_START && hour <= PRICING_CONFIG.PEAK_HOUR_END) {
      priceMultiplier += PRICING_CONFIG.PEAK_HOUR_MULTIPLIER;
    }
    
    const newPrice = (product.basePrice * priceMultiplier).toFixed(2);
    return { ...product, currentPrice: parseFloat(newPrice) };
  });
};