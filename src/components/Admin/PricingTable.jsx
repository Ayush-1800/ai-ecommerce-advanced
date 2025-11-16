import React from 'react';
import { TrendingUp } from 'lucide-react';
import { calculatePriceChange } from '../../utils/helpers';

const PricingTable = ({ products }) => {
  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <TrendingUp className="text-indigo-600" />
          Dynamic Pricing Analytics
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Real-time price adjustments based on demand and stock levels
        </p>
      </div>
      <div className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Base Price</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Current Price</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Demand</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Stock</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Sales</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => {
                const priceChange = calculatePriceChange(product.currentPrice, product.basePrice);
                return (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{product.image}</span>
                        <span className="font-medium text-gray-800">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-700 capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-gray-600">${product.basePrice.toFixed(2)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">
                          ${product.currentPrice.toFixed(2)}
                        </span>
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          priceChange > 0 
                            ? 'bg-green-100 text-green-700' 
                            : priceChange < 0 
                            ? 'bg-red-100 text-red-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {priceChange > 0 ? '+' : ''}{priceChange}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full transition-all"
                            style={{ width: `${product.demand}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{product.demand}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold ${
                        product.stock < 30 ? 'text-red-600' :
                        product.stock < 50 ? 'text-yellow-600' :
                        'text-green-600'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-blue-600">{product.sales}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;