// src/pages/Dashboard.tsx

import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { sweetAPI, Sweet, SearchQuery } from '../services/api.ts';
import { useAuth } from '../contexts/AuthContext.tsx';
import SweetCard from '../components/SweetCard.tsx';
import SearchFilters from '../components/SearchFilters.tsx';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState<SearchQuery>({});
  const [isSearching, setIsSearching] = useState(false);

  // Fetch all sweets or search results
  const { data: sweetsData, isLoading, error } = useQuery(
    ['sweets', searchQuery],
    () => {
      if (Object.keys(searchQuery).length > 0 && Object.values(searchQuery).some(v => v !== undefined && v !== '')) {
        return sweetAPI.search(searchQuery);
      }
      return sweetAPI.getAll();
    },
    {
      refetchOnWindowFocus: false,
      staleTime: 30000, // 30 seconds
    }
  );

  // Purchase mutation
  const purchaseMutation = useMutation(
    ({ id, quantity }: { id: number; quantity?: number }) => sweetAPI.purchase(id, quantity),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['sweets']);
      },
      onError: (error: any) => {
        alert(error.response?.data?.message || 'Purchase failed');
      },
    }
  );

  const handleSearch = (query: SearchQuery) => {
    setSearchQuery(query);
    setIsSearching(Object.keys(query).length > 0 && Object.values(query).some(v => v !== undefined && v !== ''));
  };

  const handlePurchase = (sweetId: number, quantity: number = 1) => {
    if (window.confirm(`Are you sure you want to purchase ${quantity} item(s)?`)) {
      purchaseMutation.mutate({ id: sweetId, quantity });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading sweets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">❌</div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Oops! Something went wrong</h2>
        <p className="text-gray-600">
          {(error as any).response?.data?.message || 'Failed to load sweets. Please try again later.'}
        </p>
      </div>
    );
  }

  const sweets = sweetsData?.data.sweets || [];
  const count = sweetsData?.data.count || 0;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to your Sweet Dashboard, {user?.username}! 🍭
        </h1>
        <p className="text-gray-600">
          Explore our delicious collection of sweets and treats
        </p>
      </div>

      {/* Search Filters */}
      <div className="mb-8">
        <SearchFilters onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          {isSearching ? 'Search Results' : 'All Sweets'} 
          <span className="text-purple-600 ml-2">({count})</span>
        </h2>
        
        {isSearching && (
          <button
            onClick={() => {
              setSearchQuery({});
              setIsSearching(false);
            }}
            className="text-purple-600 hover:text-purple-500 font-medium transition-colors"
          >
            Clear Search ✕
          </button>
        )}
      </div>

      {/* Sweets Grid */}
      {sweets.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🍭</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {isSearching ? 'No sweets found' : 'No sweets available'}
          </h3>
          <p className="text-gray-600 mb-6">
            {isSearching 
              ? 'Try adjusting your search criteria to find more sweets.'
              : 'Check back later for new delicious treats!'
            }
          </p>
          {isSearching && (
            <button
              onClick={() => {
                setSearchQuery({});
                setIsSearching(false);
              }}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              View All Sweets
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard
              key={sweet.id}
              sweet={sweet}
              onPurchase={handlePurchase}
              isPurchasing={purchaseMutation.isLoading}
              showAdminActions={false}
            />
          ))}
        </div>
      )}

      {/* Loading Overlay */}
      {purchaseMutation.isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Processing purchase...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;