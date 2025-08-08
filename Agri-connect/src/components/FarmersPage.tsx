import React from 'react';
import { Star, MapPin, Calendar } from 'lucide-react';
import { farmers } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface FarmersPageProps {
  onPageChange: (page: string, data?: any) => void;
}

export function FarmersPage({ onPageChange }: FarmersPageProps) {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getTranslation(state.language, 'farmers.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {getTranslation(state.language, 'farmers.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {farmers.map((farmer) => (
            <div
              key={farmer.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={farmer.image}
                  alt={farmer.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{farmer.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {farmer.name}
                </h3>
                
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{farmer.location}</span>
                </div>
                
                <div className="flex items-center text-gray-600 mb-4">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="text-sm">{farmer.experience} {getTranslation(state.language, 'farmers.experience')}</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {farmer.story}
                </p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-900 mb-2">Specializes in:</div>
                  <div className="flex flex-wrap gap-1">
                    {farmer.crops.slice(0, 3).map((crop, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
                      >
                        {crop}
                      </span>
                    ))}
                    {farmer.crops.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{farmer.crops.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => onPageChange('farmer-profile', { farmerId: farmer.id })}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  {getTranslation(state.language, 'farmers.meet')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}