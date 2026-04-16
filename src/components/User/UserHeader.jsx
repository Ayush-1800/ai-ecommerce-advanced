import React, { useState } from 'react';
import { ShoppingCart, Mic, LogOut, Menu, X, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { logActivity } from '../../services/activityService';

const UserHeader = ({ 
  voiceCommand, 
  isListening, 
  onVoiceCommand, 
  onViewChange, 
  setUserActivities,
  voiceError,
  isVoiceSupported 
}) => {
  const { currentUser, logout } = useAuth();
  const { cartCount } = useCart();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logActivity(null, setUserActivities, currentUser, 'Logged Out', 'User session ended');
    logout();
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart size={32} className="text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">AI Shop</h1>
              <p className="text-xs text-gray-500">Smart Shopping Experience</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right mr-2">
              <p className="text-sm font-semibold text-gray-800">{currentUser?.name}</p>
              <p className="text-xs text-gray-500">{currentUser?.email}</p>
            </div>
            
            {isVoiceSupported ? (
              <button
                onClick={onVoiceCommand}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
                title={isListening ? 'Click to stop' : 'Click to speak'}
              >
                <Mic size={18} />
                {isListening ? 'Listening...' : 'Voice Assistant'}
              </button>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-300 rounded-lg cursor-not-allowed" title="Voice not supported in this browser">
                <Mic size={18} />
                <span className="text-sm">Voice Not Available</span>
              </div>
            )}
            
            <button
              onClick={() => onViewChange('cart')}
              className="relative bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
            >
              <ShoppingCart size={18} />
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-gray-800 flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut size={18} />
              <span className="text-sm">Logout</span>
            </button>
          </div>
          
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {showMobileMenu && (
          <div className="md:hidden mt-4 space-y-2">
            {isVoiceSupported && (
              <button
                onClick={() => {
                  onVoiceCommand();
                  setShowMobileMenu(false);
                }}
                className={`w-full px-4 py-2 rounded-lg flex items-center justify-center gap-2 ${
                  isListening ? 'bg-red-500 text-white' : 'bg-indigo-600 text-white'
                }`}
              >
                <Mic size={18} />
                {isListening ? 'Stop Listening' : 'Voice Assistant'}
              </button>
            )}
            <button
              onClick={() => {
                onViewChange('cart');
                setShowMobileMenu(false);
              }}
              className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <ShoppingCart size={18} />
              Cart ({cartCount})
            </button>
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
        
        {/* Voice Command Feedback */}
        {voiceError && (
          <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-lg p-4 animate-fade-in">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-red-600 mt-1" size={20} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-red-800 mb-1">Error</p>
                <p className="text-sm text-red-700">{voiceError}</p>
              </div>
            </div>
          </div>
        )}

        {voiceCommand && !voiceError && (
          <div className="mt-4 bg-green-50 border-2 border-green-200 rounded-lg p-4 animate-fade-in">
            <div className="flex items-start gap-3">
              <Mic className="text-green-600 mt-1" size={20} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-green-800 mb-1">Voice Response</p>
                <p className="text-sm text-green-700">{voiceCommand}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default UserHeader;