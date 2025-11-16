import React from 'react';
import { Users, BarChart3 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './LoginScreen.css';

const LoginScreen = ({ setUserActivities }) => {
  const { login } = useAuth();

  const handleUserLogin = () => {
    const user = { name: 'John Doe', email: 'user@example.com' };
    login('user', user);
    
    const activity = {
      id: Date.now(),
      user: 'John Doe',
      action: 'Logged In',
      details: 'Customer login',
      timestamp: new Date().toLocaleString()
    };
    setUserActivities(prev => [activity, ...prev]);
  };

  const handleAdminLogin = () => {
    const admin = { name: 'Admin', email: 'admin@example.com' };
    login('admin', admin);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full fade-in">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-600 mb-2">AI E-Commerce</h1>
          <p className="text-gray-600">Advanced Shopping Platform</p>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={handleUserLogin}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-lg transition duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
          >
            <Users size={24} />
            <span>Login as Customer</span>
          </button>
          
          <button
            onClick={handleAdminLogin}
            className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-4 rounded-lg transition duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
          >
            <BarChart3 size={24} />
            <span>Login as Admin</span>
          </button>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="font-semibold mb-3 text-gray-800 text-center">AI-Powered Features</h3>
          <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Dynamic Pricing Based on Demand</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Smart Product Recommendations</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Voice Assistant Integration</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Predictive Restocking Alerts</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Real-time User Activity Tracking</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;