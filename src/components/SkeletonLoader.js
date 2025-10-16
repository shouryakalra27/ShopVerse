import React from 'react';

export const ProductCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-300 dark:bg-gray-700"></div>
    <div className="p-4">
      <div className="flex justify-between mb-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          ))}
        </div>
      </div>
      <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
      <div className="flex justify-between items-center mb-3">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-12"></div>
      </div>
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>
  </div>
);

export const ProductDetailSkeleton = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
      <div className="w-full h-96 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
      <div className="space-y-4">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-5 h-5 bg-gray-300 dark:bg-gray-700 rounded"></div>
          ))}
        </div>
        <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-32"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
        </div>
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
          ))}
        </div>
        <div className="flex space-x-4">
          <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded flex-1"></div>
          <div className="h-12 w-12 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  </div>
);

export const CartItemSkeleton = () => (
  <div className="animate-pulse p-6">
    <div className="flex items-center space-x-4">
      <div className="w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
      <div className="flex-1 space-y-2">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
      </div>
      <div className="flex items-center space-x-3">
        <div className="h-8 w-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
      <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>
  </div>
);

export const OrderSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-b">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
        </div>
        <div className="text-right space-y-2">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
      </div>
    </div>
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex space-x-3">
        <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded flex-1"></div>
        <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded flex-1"></div>
      </div>
    </div>
  </div>
);
