// src/components/SweetForm.tsx

import React from 'react';
import { useForm } from 'react-hook-form';
import { Sweet, CreateSweetRequest } from '../services/api';

interface SweetFormProps {
  title: string;
  sweet?: Sweet;
  onSubmit: (data: CreateSweetRequest) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

interface FormData {
  name: string;
  category: string;
  price: string;
  quantity: string;
  description: string;
  imageUrl: string;
}

const SweetForm: React.FC<SweetFormProps> = ({
  title,
  sweet,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      name: sweet?.name || '',
      category: sweet?.category || '',
      price: sweet?.price?.toString() || '',
      quantity: sweet?.quantity?.toString() || '',
      description: sweet?.description || '',
      imageUrl: sweet?.imageUrl || '',
    },
  });

  const onFormSubmit = (data: FormData) => {
    const submitData: CreateSweetRequest = {
      name: data.name.trim(),
      category: data.category.trim(),
      price: parseFloat(data.price),
      quantity: parseInt(data.quantity, 10),
      description: data.description.trim() || undefined,
      imageUrl: data.imageUrl.trim() || undefined,
    };

    onSubmit(submitData);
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
    'Mints',
    'Licorice',
    'Sour Candy',
    'Sugar-Free',
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🍭</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sweet Name *
              </label>
              <input
                type="text"
                {...register('name', {
                  required: 'Sweet name is required',
                  minLength: { value: 1, message: 'Name cannot be empty' },
                  maxLength: { value: 100, message: 'Name must be less than 100 characters' },
                })}
                className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                  errors.name ? 'border-red-500' : ''
                }`}
                placeholder="Enter sweet name"
                disabled={isLoading}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <div className="relative">
                <select
                  {...register('category', {
                    required: 'Category is required',
                  })}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors appearance-none bg-white ${
                    errors.category ? 'border-red-500' : ''
                  }`}
                  disabled={isLoading}
                >
                  <option value="">Select a category</option>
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
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Price and Quantity Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register('price', {
                    required: 'Price is required',
                    min: { value: 0.01, message: 'Price must be greater than 0' },
                  })}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                    errors.price ? 'border-red-500' : ''
                  }`}
                  placeholder="0.00"
                  disabled={isLoading}
                />
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity *
                </label>
                <input
                  type="number"
                  min="0"
                  {...register('quantity', {
                    required: 'Quantity is required',
                    min: { value: 0, message: 'Quantity must be 0 or greater' },
                  })}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                    errors.quantity ? 'border-red-500' : ''
                  }`}
                  placeholder="0"
                  disabled={isLoading}
                />
                {errors.quantity && (
                  <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                {...register('description', {
                  maxLength: { value: 500, message: 'Description must be less than 500 characters' },
                })}
                rows={4}
                className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-vertical ${
                  errors.description ? 'border-red-500' : ''
                }`}
                placeholder="Enter a description for your sweet (optional)"
                disabled={isLoading}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                {...register('imageUrl', {
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: 'Please enter a valid URL starting with http:// or https://',
                  },
                })}
                className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                  errors.imageUrl ? 'border-red-500' : ''
                }`}
                placeholder="https://example.com/sweet-image.jpg (optional)"
                disabled={isLoading}
              />
              {errors.imageUrl && (
                <p className="mt-1 text-sm text-red-600">{errors.imageUrl.message}</p>
              )}
              <p className="mt-1 text-sm text-gray-500">
                Optional: Add an image URL to showcase your sweet
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={onCancel}
                disabled={isLoading}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {sweet ? 'Updating...' : 'Creating...'}
                  </div>
                ) : (
                  sweet ? 'Update Sweet' : 'Create Sweet'
                )}
              </button>
            </div>
          </form>

          {/* Helper Text */}
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-700">
              <span className="font-medium">💡 Pro Tip:</span> Use high-quality images and detailed descriptions to make your sweets more appealing to customers!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SweetForm;