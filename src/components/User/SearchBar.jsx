import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchQuery, selectedCategory, onSearchChange, onCategoryChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
          />
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition cursor-pointer bg-white"
        >
          <option value="all">All Categories</option>
          <option value="grocery">🛒 Grocery</option>
          <option value="electronics">💻 Electronics</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;