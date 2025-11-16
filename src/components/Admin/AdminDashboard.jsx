import React, { useState } from 'react';
import { BarChart3, LogOut, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import StatsCards from './StatsCards';
import RestockingTable from './RestockingTable';
import PricingTable from './PricingTable';
import ActivityLog from './ActivityLog';
import './AdminDashboard.css';

const AdminDashboard = ({ userActivities }) => {
  const { logout } = useAuth();
  const { products, orders } = useProducts();
  const [adminView, setAdminView] = useState('overview');

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <BarChart3 size={32} className="text-indigo-400" />
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-gray-400">AI-Powered Analytics</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6 overflow-x-auto">
          <button
            onClick={() => setAdminView('overview')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              adminView === 'overview'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setAdminView('activities')}
            className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
              adminView === 'activities'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Activity size={18} />
            User Activities
            {userActivities.length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {userActivities.length}
              </span>
            )}
          </button>
        </div>

        {adminView === 'overview' ? (
          <>
            <StatsCards products={products} orders={orders} />
            <RestockingTable products={products} />
            <PricingTable products={products} />
          </>
        ) : (
          <ActivityLog activities={userActivities} />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;