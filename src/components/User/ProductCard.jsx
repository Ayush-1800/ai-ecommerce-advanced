import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { logActivity } from '../../services/activityService';

const ProductCard = ({ product, setUserActivities }) => {
  const { currentUser } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    logActivity(null, setUserActivities, currentUser, 'Added to Cart', `${product.name} - $${product.currentPrice}`);
  };

  const priceChanged = product.currentPrice !== product.basePrice;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 card-hover">
      <div className="p-6 text-center">
        <div className="text-6xl mb-4">{product.image}</div>
        
        <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
        
        <div className="flex items-center justify-center gap-1 mb-3">
          <Star className="text-yellow-400 fill-current" size={16} />
          <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
          <span className="text-xs text-gray-400 ml-1">({product.sales} sold)</span>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-2xl font-bold text-indigo-600">
              ${product.currentPrice.toFixed(2)}
            </span>
            {priceChanged && (
              <span className="text-sm text-gray-500 line-through">
                ${product.basePrice.toFixed(2)}
              </span>
            )}
          </div>
          {priceChanged && (
            <p className="text-xs text-green-600 font-semibold">
              🤖 AI Dynamic Pricing Active
            </p>
          )}
        </div>
        
        <div className="text-sm text-gray-600 mb-4 space-y-1">
          <div className="flex items-center justify-between">
            <span>Stock:</span>
            <span className={`font-semibold ${
              product.stock < 30 ? 'text-red-600' :
              product.stock < 50 ? 'text-yellow-600' :
              'text-green-600'
            }`}>
              {product.stock} units
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Demand:</span>
            <span className="font-semibold text-indigo-600">{product.demand}%</span>
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;