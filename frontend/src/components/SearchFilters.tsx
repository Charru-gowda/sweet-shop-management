// src/components/SearchFilters.tsx

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { SearchQuery } from '../services/api.ts';

interface SearchFiltersProps {
  onSearch: (query: SearchQuery) => void;
  isLoading?: boolean;
}

interface SearchFormData {
  name: string;
  category: string;
  minPrice: string;
  maxPrice: string;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ onSearch, isLoading = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
  } = useForm<SearchFormData>({
    defaultValues: {
      name: '',
      category: '',
      minPrice: '',
      maxPrice: '',
    }
  });

  const watchedValues = watch();
  const hasFilters = Object.values(watchedValues).some(value => value !== '');

  const onSubmit = (data: SearchFormData) => {
    const query: SearchQuery = {};
    
    if (data.name.trim()) query.name = data.name.trim();
    if (data.category.trim()) query.category = data.category.trim();
    if (data.minPrice) query.minPrice = parseFloat(data.minPrice);
    if (data.maxPrice) query.maxPrice = parseFloat(data.maxPrice);
    
    onSearch(query);
  };

  const handleClear = () => {
    reset();
    onSearch({});
  };

  const commonCategories = [
    'Chocolate',
    'Gummy',
    'Hard Candy',
    'Lollipops',
    'Marshmallow',
    'Caramel',
    'Toffee',
    'Fudge',
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xl">🔍</span>
          <h2 className="text-lg font-semibold text-gray-800">Search & Filter</h2>
        </div>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-purple-600 hover:text-purple-500 font-medium transition-colors"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Quick Search */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              {...register('name')}
              placeholder="Search by name..."
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
              disabled={isLoading}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400">🔍</span>
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-gray-200">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <div className="relative">
                <select
                  {...register('category')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors appearance-none bg-white"
                  disabled={isLoading}
                >
                  <option value="">All Categories</option>
                  {commonCategories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register('minPrice')}
                  placeholder="0.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register('maxPrice')}
                  placeholder="100.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Searching...
              </div>
            ) : (
              'Search'
            )}
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={handleClear}
              disabled={isLoading}
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Filter Tags */}
        {!isExpanded && (
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="text-sm text-gray-500">Quick filters:</span>
            {commonCategories.slice(0, 4).map(category => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  reset({ category });
                  onSearch({ category });
                }}
                className="px-3 py-1 bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-full text-sm transition-colors"
                disabled={isLoading}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchFilters;