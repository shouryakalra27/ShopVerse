import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Categories = ({ addToCart, addToWishlist }) => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 300]);

  const products = [
    { name: "Air Max 270", brand: "Nike", price: 150, image: "https://via.placeholder.com/300x200?text=Nike+Air+Max" },
    { name: "Air Force 1", brand: "Nike", price: 1, image: "https://via.placeholder.com/300x200?text=Nike+Air+Force" },
    { name: "Jordan 1", brand: "Nike", price: 170, image: "https://via.placeholder.com/300x200?text=Nike+Jordan" },
    { name: "Dunk Low", brand: "Nike", price: 100, image: "https://via.placeholder.com/300x200?text=Nike+Dunk" },
    { name: "Blazer Mid", brand: "Nike", price: 85, image: "https://via.placeholder.com/300x200?text=Nike+Blazer" },
    { name: "Stan Smith", brand: "Adidas", price: 80, image: "https://via.placeholder.com/300x200?text=Adidas+Stan+Smith" },
    { name: "Ultraboost", brand: "Adidas", price: 180, image: "https://via.placeholder.com/300x200?text=Adidas+Ultraboost" },
    { name: "Gazelle", brand: "Adidas", price: 90, image: "https://via.placeholder.com/300x200?text=Adidas+Gazelle" },
    { name: "Superstar", brand: "Adidas", price: 85, image: "https://via.placeholder.com/300x200?text=Adidas+Superstar" },
    { name: "NMD R1", brand: "Adidas", price: 130, image: "https://via.placeholder.com/300x200?text=Adidas+NMD" },
    { name: "Chuck Taylor", brand: "Converse", price: 60, image: "https://via.placeholder.com/300x200?text=Converse+Chuck" },
    { name: "One Star", brand: "Converse", price: 70, image: "https://via.placeholder.com/300x200?text=Converse+One+Star" },
    { name: "Chuck 70", brand: "Converse", price: 75, image: "https://via.placeholder.com/300x200?text=Converse+Chuck70" },
    { name: "Suede Classic", brand: "Puma", price: 65, image: "https://via.placeholder.com/300x200?text=Puma+Suede" },
    { name: "RS-X", brand: "Puma", price: 110, image: "https://via.placeholder.com/300x200?text=Puma+RS-X" },
    { name: "Cali", brand: "Puma", price: 80, image: "https://via.placeholder.com/300x200?text=Puma+Cali" },
    { name: "Future Rider", brand: "Puma", price: 70, image: "https://via.placeholder.com/300x200?text=Puma+Future" },
    { name: "Old Skool", brand: "Vans", price: 60, image: "https://via.placeholder.com/300x200?text=Vans+Old+Skool" },
    { name: "Authentic", brand: "Vans", price: 50, image: "https://via.placeholder.com/300x200?text=Vans+Authentic" },
    { name: "Sk8-Hi", brand: "Vans", price: 65, image: "https://via.placeholder.com/300x200?text=Vans+Sk8" },
  ];

  const brands = ['All', 'Nike', 'Adidas', 'Converse', 'Puma', 'Vans'];

  const filteredProducts = products.filter(product => {
    const brandMatch = selectedBrand === 'All' || product.brand === selectedBrand;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return brandMatch && priceMatch;
  });

  return (
    <div className="min-h-screen py-8 relative z-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">Shop Sneakers</h1>
        
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200/50 dark:border-gray-700/50 sticky top-8">
              <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Filters</h2>
              
              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">Brand</h3>
                <div className="space-y-1">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ?{
                        selectedBrand === brand
                          ? 'bg-blue-500 text-white'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Price Filter */}
              <div>
                <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">Price Range</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="0"
                      max="300"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="w-20 px-2 py-1 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      placeholder="Min"
                    />
                    <span className="text-gray-500 dark:text-gray-400">-</span>
                    <input
                      type="number"
                      min="0"
                      max="300"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 300])}
                      className="w-20 px-2 py-1 text-sm border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      placeholder="Max"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {[50, 100, 150, 200].map((price) => (
                      <button
                        key={price}
                        onClick={() => setPriceRange([0, price])}
                        className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-blue-100 dark:hover:bg-blue-900"
                      >
                        Under ?{price}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={index} 
                  product={product} 
                  addToCart={addToCart} 
                  addToWishlist={addToWishlist} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
