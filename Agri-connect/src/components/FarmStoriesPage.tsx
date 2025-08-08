import React from 'react';
import { Calendar, User } from 'lucide-react';
import { farmStories } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface FarmStoriesPageProps {
  onPageChange: (page: string) => void;
}

export function FarmStoriesPage({ onPageChange }: FarmStoriesPageProps) {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getTranslation(state.language, 'stories.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {getTranslation(state.language, 'stories.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {farmStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
            >
              <div className="relative">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-semibold mb-1">{story.title}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {story.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {story.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{story.farmerName}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(story.date).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <button className="text-green-600 hover:text-green-700 font-medium text-sm group-hover:underline transition-all">
                    Read Full Story →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Story */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={farmStories[0].image}
                alt={farmStories[0].title}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12">
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Featured Story
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {farmStories[0].title}
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                {farmStories[0].description}
              </p>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2 text-gray-500">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{farmStories[0].farmerName}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-500">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(farmStories[0].date).toLocaleDateString()}</span>
                </div>
              </div>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Read Full Story
              </button>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Share Your Farm Story</h2>
          <p className="text-xl mb-6">
            Are you a farmer with a story to tell? Share your journey, challenges, and successes with our community.
          </p>
          <button
            onClick={() => onPageChange('chat')}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}