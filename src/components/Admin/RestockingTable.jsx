import React from 'react';
import { Package } from 'lucide-react';
import { checkRestocking } from '../../services/restockingService';

const RestockingTable = ({ products }) => {
  const restockingNeeded = checkRestocking(products);

  return (
    <div className="bg-white rounded-lg shadow-md mb-8">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Package className="text-indigo-600" />
          AI Predictive Restocking
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Intelligent stock management based on sales velocity
        </p>
      </div>
      <div className="p-6">
        {restockingNeeded.length === 0 ? (
          <div className="text-center py-12">
            <Package size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">All products have sufficient stock</p>
            <p className="text-sm text-gray-400 mt-1">No restocking needed at this time</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Current Stock</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Days Left</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Urgency</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Recommended Order</th>
                </tr>
              </thead>
              <tbody>
                {restockingNeeded.map(product => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{product.image}</span>
                        <div>
                          <span className="font-medium text-gray-800">{product.name}</span>
                          <p className="text-xs text-gray-500 capitalize">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-gray-700">{product.stock}</span>
                      <span className="text-gray-500 text-sm ml-1">units</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold ${
                        product.daysOfStock < 3 ? 'text-red-600' :
                        product.daysOfStock < 7 ? 'text-yellow-600' :
                        'text-green-600'
                      }`}>
                        {product.daysOfStock}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">days</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.urgency === 'urgent' ? 'bg-red-100 text-red-700' :
                        product.urgency === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {product.urgency.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-indigo-600 text-lg">
                        {product.recommendedOrder}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">units</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestockingTable;