import React, { useState } from 'react';
import { ShoppingCart, Filter, Leaf } from 'lucide-react';
import { products } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface ProducePageProps {
  onPageChange: (page: string) => void;
}

export function ProducePage({ onPageChange }: ProducePageProps) {
  const { state, dispatch } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showSeasonal, setShowSeasonal] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: getTranslation(state.language, 'produce.all') },
    { id: 'fruits', label: getTranslation(state.language, 'produce.fruits') },
    { id: 'vegetables', label: getTranslation(state.language, 'produce.vegetables') },
    { id: 'flowers', label: getTranslation(state.language, 'produce.flowers') }
  ];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const seasonalMatch = !showSeasonal || product.seasonal;
    return categoryMatch && seasonalMatch;
  });

  const handleAddToCart = (product: any) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getTranslation(state.language, 'produce.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {getTranslation(state.language, 'produce.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Filter Products</h2>
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Seasonal Filter */}
          <div className="flex items-center">
            <button
              onClick={() => setShowSeasonal(!showSeasonal)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                showSeasonal
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              <Leaf className="h-4 w-4" />
              <span>{getTranslation(state.language, 'produce.seasonal')} Only</span>
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {product.seasonal && (
                    <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Seasonal
                    </span>
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.inStock 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {product.inStock ? 'Available' : 'Out of Stock'}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
                    {product.category}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">By {product.farmerName}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                    <span className="text-gray-600 text-sm ml-1">/{product.unit}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                    product.inStock
                      ? 'bg-green-600 text-white hover:bg-green-700 transform hover:scale-105'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{getTranslation(state.language, 'produce.addToCart')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Leaf className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more products.</p>
          </div>
        )}
      </div>
    </div>
  );
}