import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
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
  const { currentUser } = useAuth();
  const { products, updateProductStock, addOrder } = useProducts();
  const { cart, clearCart, addToCart: addToCartContext } = useCart();
  const [viewMode, setViewMode] = useState('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [recommendations, setRecommendations] = useState([]);

  // Voice Assistant Callbacks
  const voiceCallbacks = {
    addToCart: (product) => {
      addToCartContext(product);
      logActivity(null, setUserActivities, currentUser, 'Added to Cart (Voice)', `${product.name} - ${product.currentPrice}`);
    },
    search: (query) => {
      setSearchQuery(query);
      logActivity(null, setUserActivities, currentUser, 'Searched (Voice)', `Query: "${query}"`);
    },
    changeCategory: (category) => {
      setSelectedCategory(category);
      setViewMode('products');
      logActivity(null, setUserActivities, currentUser, 'Changed Category (Voice)', `Viewing: ${category}`);
    },
    viewCart: () => {
      setViewMode('cart');
      logActivity(null, setUserActivities, currentUser, 'Viewed Cart (Voice)', 'Opened shopping cart');
    },
    checkout: () => {
      if (viewMode !== 'cart') {
        setViewMode('cart');
      }
    }
  };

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
  };

  const filteredProducts = filterProducts(products, searchQuery, selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <UserHeader 
        voiceCommand={transcript || response}
        isListening={isListening}
        onVoiceCommand={handleVoiceCommand}
        onViewChange={setViewMode}
        setUserActivities={setUserActivities}
        voiceError={error}
        isVoiceSupported={isSupported}
      />

      <div className="container mx-auto px-4 py-8">
        <VoiceCompatibilityAlert />
        
        {viewMode === 'products' ? (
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