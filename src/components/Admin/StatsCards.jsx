import React from 'react';
import { DollarSign, ShoppingCart, Package, TrendingUp } from 'lucide-react';

const StatsCards = ({ products, orders }) => {
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const lowStockCount = products.filter(p => p.stock < 50).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition card-hover">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              ${totalRevenue.toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-1">From {totalOrders} orders</p>
          </div>
          <div className="bg-green-100 p-3 rounded-full">
            <DollarSign className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition card-hover">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Orders</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{totalOrders}</p>
            <p className="text-xs text-gray-400 mt-1">Successfully completed</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-full">
            <ShoppingCart className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition card-hover">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Products</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{products.length}</p>
            <p className="text-xs text-gray-400 mt-1">Active inventory</p>
          </div>
          <div className="bg-purple-100 p-3 rounded-full">
            <Package className="text-purple-600" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition card-hover">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Low Stock Alert</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{lowStockCount}</p>
            <p className="text-xs text-gray-400 mt-1">Needs attention</p>
          </div>
          <div className="bg-red-100 p-3 rounded-full">
            <TrendingUp className="text-red-600" size={32} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;