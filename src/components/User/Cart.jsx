import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { logActivity } from '../../services/activityService';

import { useNavigation } from '../../context/NavigationContext';

const Cart = ({ onCheckout, setUserActivities }) => {
  const { currentUser } = useAuth();
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { navigate } = useNavigation();

  const handleUpdateQuantity = (productId, productName, change) => {
    updateQuantity(productId, change);
    logActivity(null, setUserActivities, currentUser, 'Updated Cart', `${productName} quantity ${change > 0 ? 'increased' : 'decreased'}`);
  };

  const handleRemove = (productId, productName) => {
    removeFromCart(productId);
    logActivity(null, setUserActivities, currentUser, 'Removed from Cart', productName);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
        <button
          onClick={() => navigate('products')}
          className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingCart size={72} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-xl font-medium mb-2">Your cart is empty</p>
          <p className="text-gray-400 mb-6">Add some products to get started!</p>
          <button
            onClick={() => navigate('products')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition font-semibold"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div 
                key={item.id} 
                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <div className="text-5xl">{item.image}</div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                  <p className="text-gray-600">${item.currentPrice.toFixed(2)} each</p>
                  <p className="text-xs text-gray-500 capitalize mt-1">{item.category}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.name, -1)}
                    className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.name, 1)}
                    className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <div className="text-right min-w-[100px]">
                  <p className="font-bold text-xl text-indigo-600">
                    ${(item.currentPrice * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">{item.quantity} × ${item.currentPrice.toFixed(2)}</p>
                </div>
                
                <button
                  onClick={() => handleRemove(item.id, item.name)}
                  className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition"
                  title="Remove from cart"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-gray-200 pt-6">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span className="font-semibold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span className="font-semibold">${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-6 py-4 border-t-2 border-gray-300">
              <span className="text-2xl font-bold text-gray-800">Total:</span>
              <span className="text-4xl font-bold text-indigo-600">
                ${(cartTotal * 1.08).toFixed(2)}
              </span>
            </div>
            
            <button
              onClick={onCheckout}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <ShoppingCart size={22} />
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;