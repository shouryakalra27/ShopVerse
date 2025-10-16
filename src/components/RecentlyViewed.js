import React from 'react';
import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';

const RecentlyViewed = () => {
  const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed();

  if (recentlyViewed.length === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recently Viewed
        </h3>
        <button
          onClick={clearRecentlyViewed}
          className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Clear All
        </button>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {recentlyViewed.map((product) => (
          <Link
            key={product.id}
            to={`/product/?{product.id}`}
            className="flex-shrink-0 w-32 group"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-24 object-cover rounded-lg mb-2 group-hover:opacity-80 transition-opacity"
            />
            <p className="text-xs font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
              {product.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ₹{product.price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
