// src/components/SweetCard.tsx

import React, { useState } from 'react';
import { Sweet } from '../services/api.ts';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase?: (id: number, quantity: number) => void;
  onEdit?: (sweet: Sweet) => void;
  onDelete?: (id: number) => void;
  onRestock?: (id: number, quantity: number) => void;
  isPurchasing?: boolean;
  showAdminActions?: boolean;
}

const SweetCard: React.FC<SweetCardProps> = ({
  sweet,
  onPurchase,
  onEdit,
  onDelete,
  onRestock,
  isPurchasing = false,
  showAdminActions = false,
}) => {
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);
  const [restockQuantity, setRestockQuantity] = useState(10);
  const [showRestockModal, setShowRestockModal] = useState(false);

  const handlePurchase = () => {
    if (onPurchase && purchaseQuantity > 0) {
      onPurchase(sweet.id, purchaseQuantity);
      setPurchaseQuantity(1);
    }
  };

  const handleRestock = () => {
    if (onRestock && restockQuantity > 0) {
      onRestock(sweet.id, restockQuantity);
      setRestockQuantity(10);
      setShowRestockModal(false);
    }
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const isOutOfStock = sweet.quantity === 0;

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
        {/* Image */}
        <div className="relative">
          {sweet.imageUrl ? (
            <img
              src={sweet.imageUrl}
              alt={sweet.name}
              className="w-full h-48 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=${encodeURIComponent(sweet.name)}`;
              }}
            />
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
              <span className="text-6xl">🍭</span>
            </div>
          )}
          
          {/* Stock Status Badge */}
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${
            isOutOfStock 
              ? 'bg-red-100 text-red-800' 
              : sweet.quantity < 10 
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-green-100 text-green-800'
          }`}>
            {isOutOfStock ? 'Out of Stock' : `${sweet.quantity} in stock`}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-800 mb-1">{sweet.name}</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                {sweet.category}
              </span>
              <span className="text-xl font-bold text-gray-800">{formatPrice(sweet.price)}</span>
            </div>
          </div>

          {/* Description */}
          {sweet.description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{sweet.description}</p>
          )}

          {/* Actions */}
          {!showAdminActions ? (
            // Customer Actions
            <div className="space-y-3">
              {!isOutOfStock && (
                <div className="flex items-center space-x-2">
                  <label className="text-sm text-gray-600">Quantity:</label>
                  <select
                    value={purchaseQuantity}
                    onChange={(e) => setPurchaseQuantity(Number(e.target.value))}
                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                    disabled={isPurchasing}
                  >
                    {Array.from({ length: Math.min(sweet.quantity, 10) }, (_, i) => i + 1).map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              )}

              <button
                onClick={handlePurchase}
                disabled={isOutOfStock || isPurchasing}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                  isOutOfStock || isPurchasing
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg'
                }`}
              >
                {isPurchasing ? 'Processing...' : isOutOfStock ? 'Out of Stock' : `Purchase ${formatPrice(sweet.price * purchaseQuantity)}`}
              </button>
            </div>
          ) : (
            // Admin Actions
            <div className="space-y-2">
              <div className="flex space-x-2">
                <button
                  onClick={() => onEdit && onEdit(sweet)}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowRestockModal(true)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                >
                  Restock
                </button>
              </div>
              <button
                onClick={() => onDelete && window.confirm(`Are you sure you want to delete "${sweet.name}"?`) && onDelete(sweet.id)}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="px-6 pb-4 text-xs text-gray-500">
          <div className="flex justify-between">
            <span>Added: {new Date(sweet.createdAt).toLocaleDateString()}</span>
            <span>Updated: {new Date(sweet.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Restock Modal */}
      {showRestockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Restock {sweet.name}
            </h3>
            <p className="text-gray-600 mb-4">
              Current stock: {sweet.quantity} items
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add quantity:
              </label>
              <input
                type="number"
                min="1"
                value={restockQuantity}
                onChange={(e) => setRestockQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter quantity to add"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowRestockModal(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRestock}
                disabled={restockQuantity <= 0}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors disabled:bg-gray-300 disabled:text-gray-500"
              >
                Restock
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SweetCard;