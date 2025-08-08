import React from 'react';
import { Leaf, Users, Package, Vote } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const { state } = useAppContext();

  const features = [
    {
      icon: <Users className="h-12 w-12 text-green-600" />,
      title: getTranslation(state.language, 'home.discover'),
      description: 'Meet local farmers and learn their stories',
      action: () => onPageChange('farmers')
    },
    {
      icon: <Leaf className="h-12 w-12 text-green-600" />,
      title: getTranslation(state.language, 'home.order'),
      description: 'Fresh, organic produce delivered to your door',
      action: () => onPageChange('produce')
    },
    {
      icon: <Package className="h-12 w-12 text-green-600" />,
      title: getTranslation(state.language, 'home.weekly'),
      description: 'Curated boxes of seasonal produce',
      action: () => onPageChange('subscription')
    },
    {
      icon: <Vote className="h-12 w-12 text-green-600" />,
      title: getTranslation(state.language, 'home.vote'),
      description: 'Influence what gets grown next season',
      action: () => onPageChange('poll')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {getTranslation(state.language, 'home.hero')}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {getTranslation(state.language, 'home.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onPageChange('farmers')}
                  className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors transform hover:scale-105"
                >
                  {getTranslation(state.language, 'home.discover')}
                </button>
                <button
                  onClick={() => onPageChange('produce')}
                  className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-colors"
                >
                  {getTranslation(state.language, 'home.order')}
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fresh produce"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Live from farms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FarmConnect?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Direct connection with farmers means fresher food, fair prices, and sustainable farming practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
              onClick={feature.action}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                <div className="mt-auto">
                  <div className="inline-flex items-center text-green-600 font-medium group-hover:text-green-700">
                    Learn More
                    <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-200">Happy Farmers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2000+</div>
              <div className="text-green-200">Fresh Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-green-200">Satisfied Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-green-200">Cities Served</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}