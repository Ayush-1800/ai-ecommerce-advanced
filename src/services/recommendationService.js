export const generateRecommendations = (cart, products) => {
  if (cart.length === 0) return [];
  
  const cartCategories = cart.map(item => item.category);
  const cartProductIds = cart.map(item => item.id);
  
  const recommended = products
    .filter(p => !cartProductIds.includes(p.id))
    .map(p => {
      let score = 0;
      
      // Category matching
      if (cartCategories.includes(p.category)) score += 30;
      
      // Demand-based scoring
      score += (p.demand / 100) * 25;
      
      // Rating-based scoring
      score += (p.rating / 5) * 20;
      
      // Sales performance
      score += (p.sales / 500) * 15;
      
      // Price compatibility
      const avgCartPrice = cart.reduce((sum, item) => sum + item.currentPrice, 0) / cart.length;
      if (Math.abs(p.currentPrice - avgCartPrice) < avgCartPrice * 0.5) {
        score += 10;
      }
      
      return { ...p, recommendScore: score };
    })
    .sort((a, b) => b.recommendScore - a.recommendScore)
    .slice(0, 4);
  
  return recommended;
};