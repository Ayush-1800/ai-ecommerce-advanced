import React from 'react';
import { Star, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { logActivity } from '../../services/activityService';

const Recommendations = ({ recommendations, setUserActivities }) => {
  const { currentUser } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    logActivity(null, setUserActivities, currentUser, 'Added to Cart', `${product.name} - $${product.currentPrice} (Recommended)`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="text-yellow-500" size={28} />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">AI Recommended For You</h2>
          <p className="text-gray-600 text-sm">Based on your cart and browsing history</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {recommendations.map(product => (
          <div 
            key={product.id} 
            className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border-2 border-indigo-200 hover:border-indigo-400 transition-all card-hover"
          >
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {Math.round(product.recommendScore)}% Match
                </span>
              </div>
              
              <div className="text-4xl mb-3">{product.image}</div>
              <h3 className="font-semibold mb-2 text-gray-800">{product.name}</h3>
              
              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="text-yellow-400 fill-current" size={14} />
                <span className="text-xs text-gray-600">{product.rating}</span>
              </div>
              
              <p className="text-lg font-bold text-indigo-600 mb-3">
                ${product.currentPrice.toFixed(2)}
              </p>
              
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2 rounded-lg transition shadow-md hover:shadow-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;