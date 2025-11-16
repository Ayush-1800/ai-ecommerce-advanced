export const calculatePriceChange = (currentPrice, basePrice) => {
  return ((currentPrice - basePrice) / basePrice * 100).toFixed(1);
};

export const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleString();
};

export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

export const filterProducts = (products, searchQuery, selectedCategory) => {
  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
};