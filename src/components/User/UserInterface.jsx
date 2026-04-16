import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import UserHeader from './UserHeader';
import SearchBar from './SearchBar';
import ProductGrid from './ProductGrid';
import Cart from './Cart';
import Recommendations from './Recommendations';
import VoiceCommandGuide from './VoiceCommandGuide';
import VoiceCompatibilityAlert from '../common/VoiceCompatibilityAlert';
import { generateRecommendations } from '../../services/recommendationService';
import { logActivity } from '../../services/activityService';
import { filterProducts } from '../../utils/helpers';

const UserInterface = ({ setUserActivities }) => {
  const { currentUser, logout } = useAuth();
  const { products, updateProductStock, addOrder } = useProducts();
  const { cart, clearCart, addToCart: addToCartContext, removeFromCart, cartTotal } = useCart();
  const { page, navigate } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [recommendations, setRecommendations] = useState([]);

  // Voice Assistant Callbacks - memoized to prevent unnecessary re-registration
  const voiceCallbacks = useMemo(() => ({
    addToCart: (product, quantity = 1) => {
      console.log(`[UserInterface] addToCart callback - product: ${product?.name}, quantity: ${quantity}`);
      addToCartContext(product, quantity);
      logActivity(null, setUserActivities, currentUser, 'Added to Cart (Voice)', `${quantity}x ${product.name} - $${(product.currentPrice * quantity).toFixed(2)}`);
    },
    search: (query) => {
      setSearchQuery(query);
      logActivity(null, setUserActivities, currentUser, 'Searched (Voice)', `Query: "${query}"`);
    },
    changeCategory: (category) => {
      setSelectedCategory(category);
      navigate('products');
      logActivity(null, setUserActivities, currentUser, 'Changed Category (Voice)', `Viewing: ${category}`);
    },
    viewCart: () => {
      navigate('cart');
      logActivity(null, setUserActivities, currentUser, 'Viewed Cart (Voice)', 'Opened shopping cart');
    },
    navigate: (page) => {
      navigate(page);
      logActivity(null, setUserActivities, currentUser, 'Navigated (Voice)', `Navigated to ${page}`);
    },
    checkout: () => {
      navigate('cart');
    },
    removeFromCart: (productId) => {
      removeFromCart(productId);
      logActivity(null, setUserActivities, currentUser, 'Removed from Cart (Voice)', `Removed product ${productId}`);
    },
    clearCart: () => {
      clearCart();
      logActivity(null, setUserActivities, currentUser, 'Cleared Cart (Voice)', 'Shopping cart cleared');
    },
    getCartTotal: () => {
      return cartTotal;
    },
    filterByCategory: (category) => {
      setSelectedCategory(category);
      navigate('products');
      logActivity(null, setUserActivities, currentUser, 'Filtered Products (Voice)', `Filter: ${category}`);
    },
    applyFilters: (filters) => {
      if (filters.category) {
        setSelectedCategory(filters.category);
      }
      logActivity(null, setUserActivities, currentUser, 'Applied Filters (Voice)', `Filters: ${JSON.stringify(filters)}`);
    },
    logout: () => {
      logActivity(null, setUserActivities, currentUser, 'Logout (Voice)', 'User logged out via voice command');
      logout();
    }
  }), [addToCartContext, setUserActivities, currentUser, removeFromCart, clearCart, cartTotal, logout, navigate]);

  const {
    isListening,
    transcript,
    response,
    error,
    startListening,
    stopListening,
    isSupported
  } = useVoiceAssistant(products, voiceCallbacks);

  useEffect(() => {
    const recommended = generateRecommendations(cart, products);
    setRecommendations(recommended);
  }, [cart, products]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      logActivity(null, setUserActivities, currentUser, 'Searched', `Query: "${query}"`);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    logActivity(null, setUserActivities, currentUser, 'Changed Category', `Viewing: ${category}`);
  };

  const handleVoiceCommand = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
      logActivity(null, setUserActivities, currentUser, 'Voice Command', 'Activated voice assistant');
    }
  };

  const handleCheckout = () => {
    const order = {
      id: Date.now(),
      user: currentUser?.name,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0),
      date: new Date().toLocaleString(),
      status: 'completed'
    };
    
    addOrder(order);
    
    cart.forEach(item => {
      updateProductStock(item.id, item.quantity);
    });
    
    logActivity(null, setUserActivities, currentUser, 'Completed Order', `Total: ${order.total.toFixed(2)} - ${cart.length} items`);
    clearCart();
    alert('Order placed successfully!');
    navigate('products');
  };

  const filteredProducts = filterProducts(products, searchQuery, selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <UserHeader 
        voiceCommand={transcript || response}
        isListening={isListening}
        onVoiceCommand={handleVoiceCommand}
        onViewChange={navigate}
        setUserActivities={setUserActivities}
        voiceError={error}
        isVoiceSupported={isSupported}
      />

      <div className="container mx-auto px-4 py-8">
        <VoiceCompatibilityAlert />
        
        {page === 'products' ? (
          <>
            <SearchBar 
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onSearchChange={handleSearch}
              onCategoryChange={handleCategoryChange}
            />
            <ProductGrid products={filteredProducts} setUserActivities={setUserActivities} />
            {recommendations.length > 0 && (
              <Recommendations recommendations={recommendations} setUserActivities={setUserActivities} />
            )}
          </>
        ) : (
          <Cart onCheckout={handleCheckout} setUserActivities={setUserActivities} />
        )}
      </div>
      
      <VoiceCommandGuide />
    </div>
  );
};

export default UserInterface;