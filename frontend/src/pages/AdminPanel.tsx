// src/pages/AdminPanel.tsx

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { sweetAPI, Sweet, CreateSweetRequest, UpdateSweetRequest } from '../services/api.ts';
import SweetCard from '../components/SweetCard.tsx';
import SweetForm from '../components/SweetForm.tsx';

const AdminPanel: React.FC = () => {
  const queryClient = useQueryClient();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);

  // Fetch all sweets
  const { data: sweetsData, isLoading, error } = useQuery(
    ['sweets'],
    () => sweetAPI.getAll(),
    {
      refetchOnWindowFocus: false,
    }
  );

  // Create sweet mutation
  const createMutation = useMutation(
    (sweetData: CreateSweetRequest) => sweetAPI.create(sweetData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['sweets']);
        setShowCreateForm(false);
      },
      onError: (error: any) => {
        alert(error.response?.data?.message || 'Failed to create sweet');
      },
    }
  );

  // Update sweet mutation
  const updateMutation = useMutation(
    ({ id, data }: { id: number; data: UpdateSweetRequest }) => sweetAPI.update(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['sweets']);
        setEditingSweet(null);
      },
      onError: (error: any) => {
        alert(error.response?.data?.message || 'Failed to update sweet');
      },
    }
  );

  // Delete sweet mutation
  const deleteMutation = useMutation(
    (id: number) => sweetAPI.delete(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['sweets']);
      },
      onError: (error: any) => {
        alert(error.response?.data?.message || 'Failed to delete sweet');
      },
    }
  );

  // Restock sweet mutation
  const restockMutation = useMutation(
    ({ id, quantity }: { id: number; quantity: number }) => sweetAPI.restock(id, quantity),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['sweets']);
      },
      onError: (error: any) => {
        alert(error.response?.data?.message || 'Failed to restock sweet');
      },
    }
  );

  const handleCreateSweet = (sweetData: CreateSweetRequest) => {
    createMutation.mutate(sweetData);
  };

  const handleUpdateSweet = (sweetData: CreateSweetRequest) => {
    if (editingSweet) {
      updateMutation.mutate({ id: editingSweet.id, data: sweetData });
    }
  };

  const handleDeleteSweet = (id: number) => {
    deleteMutation.mutate(id);
  };

  const handleRestockSweet = (id: number, quantity: number) => {
    restockMutation.mutate({ id, quantity });
  };

  const handleEditSweet = (sweet: Sweet) => {
    setEditingSweet(sweet);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">❌</div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Failed to load admin panel</h2>
        <p className="text-gray-600">
          {(error as any).response?.data?.message || 'Please try again later.'}
        </p>
      </div>
    );
  }

  const sweets = sweetsData?.data.sweets || [];
  const totalSweets = sweets.length;
  const outOfStock = sweets.filter(s => s.quantity === 0).length;
  const lowStock = sweets.filter(s => s.quantity > 0 && s.quantity < 10).length;
  const totalValue = sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Admin Panel 👑
            </h1>
            <p className="text-gray-600">
              Manage your sweet shop inventory
            </p>
          </div>
          
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
          >
            ➕ Add New Sweet
          </button>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Sweets</p>
              <p className="text-2xl font-bold text-gray-800">{totalSweets}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🍭</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">{outOfStock}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">❌</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Low Stock</p>
              <p className="text-2xl font-bold text-yellow-600">{lowStock}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Value</p>
              <p className="text-2xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sweets Management */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Manage Inventory ({totalSweets} items)
        </h2>
      </div>

      {/* Sweets Grid */}
      {sweets.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🍭</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No sweets in inventory</h3>
          <p className="text-gray-600 mb-6">Start by adding your first sweet to the collection!</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Add First Sweet
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard
              key={sweet.id}
              sweet={sweet}
              onEdit={handleEditSweet}
              onDelete={handleDeleteSweet}
              onRestock={handleRestockSweet}
              showAdminActions={true}
            />
          ))}
        </div>
      )}

      {/* Create Sweet Modal */}
      {showCreateForm && (
        <SweetForm
          title="Add New Sweet"
          onSubmit={handleCreateSweet}
          onCancel={() => setShowCreateForm(false)}
          isLoading={createMutation.isLoading}
        />
      )}

      {/* Edit Sweet Modal */}
      {editingSweet && (
        <SweetForm
          title="Edit Sweet"
          sweet={editingSweet}
          onSubmit={handleUpdateSweet}
          onCancel={() => setEditingSweet(null)}
          isLoading={updateMutation.isLoading}
        />
      )}

      {/* Loading Overlay */}
      {(createMutation.isLoading || updateMutation.isLoading || deleteMutation.isLoading || restockMutation.isLoading) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Processing...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;