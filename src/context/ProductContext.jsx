import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialProducts } from '../data/initialProducts';
import { applyDynamicPricing } from '../services/pricingService';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const pricedProducts = applyDynamicPricing(initialProducts);
    setProducts(pricedProducts);
  }, []);

  const updateProductStock = (productId, quantityChange) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { 
              ...product, 
              stock: product.stock - quantityChange,
              sales: product.sales + quantityChange
            }
          : product
      )
    );
  };

  const addOrder = (order) => {
    setOrders(prev => [order, ...prev]);
  };

  const value = {
    products,
    setProducts,
    orders,
    addOrder,
    updateProductStock
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
