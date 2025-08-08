import React from 'react';
import { Star, MapPin, Calendar, ArrowLeft, ShoppingCart, Package } from 'lucide-react';
import { farmers, products } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface FarmerProfileProps {
  farmerId: string;
  onPageChange: (page: string) => void;
}

export function FarmerProfile({ farmerId, onPageChange }: FarmerProfileProps) {
  const { state, dispatch } = useAppContext();
  const farmer = farmers.find(f => f.id === farmerId);
  const farmerProducts = products.filter(p => p.farmerId === farmerId);

  if (!farmer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Farmer not found</h2>
          <button
            onClick={() => onPageChange('farmers')}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Back to Farmers
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (product: any) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => onPageChange('farmers')}
            className="flex items-center text-green-600 hover:text-green-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Farmers
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Farmer Profile */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="relative">
            <img
              src={farmer.image}
              alt={farmer.name}
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <div className="text-white">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{farmer.name}</h1>
                <div className="flex items-center space-x-4 text-sm md:text-base">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-1" />
                    {farmer.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-1" />
                    {farmer.experience}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 mr-1 text-yellow-400 fill-current" />
                    {farmer.rating}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">About {farmer.name}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{farmer.story}</p>
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Specializations</h3>
                  <div className="flex flex-wrap gap-2">
                    {farmer.crops.map((crop, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Farmer Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-medium">{farmer.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                      <span className="font-medium">{farmer.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Products Available</span>
                    <span className="font-medium">{farmerProducts.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Specializations</span>
                    <span className="font-medium">{farmer.crops.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Farmer Products */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {getTranslation(state.language, 'farmers.products')}
            </h2>
            <span className="text-gray-600">{farmerProducts.length} items available</span>
          </div>

          {farmerProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {farmerProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-bold text-green-600">
                        ₹{product.price}
                      </span>
                      <span className="text-sm text-gray-600">per {product.unit}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
                        {product.category}
                      </span>
                      {product.seasonal && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                          Seasonal
                        </span>
                      )}
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        product.inStock 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                        product.inStock
                          ? 'bg-green-600 text-white hover:bg-green-700'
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
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Package className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Products Available</h3>
              <p className="text-gray-600">This farmer hasn't listed any products yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}