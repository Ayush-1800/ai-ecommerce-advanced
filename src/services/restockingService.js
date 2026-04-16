import { RESTOCKING_CONFIG } from '../utils/constants.js';

export const checkRestocking = (products) => {
  return products.map(product => {
    const dailySales = product.sales / 30;
    const daysOfStock = product.stock / dailySales;
    const reorderPoint = dailySales * RESTOCKING_CONFIG.REORDER_BUFFER_DAYS;
    const needsRestock = product.stock < reorderPoint;
    
    let urgency = 'low';
    if (daysOfStock < RESTOCKING_CONFIG.URGENT_THRESHOLD_DAYS) {
      urgency = 'urgent';
    } else if (daysOfStock < RESTOCKING_CONFIG.MEDIUM_THRESHOLD_DAYS) {
      urgency = 'medium';
    }
    
    const recommendedOrder = Math.ceil(dailySales * RESTOCKING_CONFIG.RECOMMENDED_SUPPLY_DAYS);
    
    return {
      ...product,
      daysOfStock: daysOfStock.toFixed(1),
      needsRestock,
      urgency,
      recommendedOrder
    };
  }).filter(p => p.needsRestock);
};