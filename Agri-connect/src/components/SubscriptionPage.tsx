import React from 'react';
import { Check, Star, Leaf } from 'lucide-react';
import { subscriptionBoxes } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface SubscriptionPageProps {
  onPageChange: (page: string, data?: any) => void;
}

export function SubscriptionPage({ onPageChange }: SubscriptionPageProps) {
  const { state } = useAppContext();

  const handleSubscribe = (boxId: string) => {
    onPageChange('payment', { type: 'subscription', itemId: boxId });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getTranslation(state.language, 'subscription.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {getTranslation(state.language, 'subscription.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subscriptionBoxes.map((box) => (
            <div
              key={box.id}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                box.popular ? 'ring-2 ring-green-500' : ''
              }`}
            >
              {box.popular && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 z-10">
                  <Star className="h-4 w-4 fill-current" />
                  <span>{getTranslation(state.language, 'subscription.popular')}</span>
                </div>
              )}
              
              <div className="relative">
                <img
                  src={box.image}
                  alt={box.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">{box.name}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {box.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">What's included:</h4>
                  <ul className="space-y-2">
                    {box.items.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-gray-900">₹{box.price}</span>
                      <span className="text-gray-600 text-sm">/week</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Estimated delivery</div>
                      <div className="text-sm font-medium text-green-600">Every Friday</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleSubscribe(box.id)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                      box.popular
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-800 text-white hover:bg-gray-900'
                    }`}
                  >
                    {getTranslation(state.language, 'subscription.subscribe')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Subscribe to FarmConnect Boxes?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Hand-picked fresh produce directly from trusted farmers</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Plans</h3>
              <p className="text-gray-600">Pause, skip, or cancel your subscription at any time</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Seasonal Variety</h3>
              <p className="text-gray-600">Discover new seasonal produce and support biodiversity</p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">What Our Subscribers Say</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-lg mb-4">"The quality of produce is amazing! Fresh vegetables delivered right to my door every week."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold">A</span>
                </div>
                <div>
                  <div className="font-semibold">Anita Sharma</div>
                  <div className="text-sm opacity-80">Family Essentials Subscriber</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-lg mb-4">"Love the variety of fruits! My kids now eat more fruits thanks to FarmConnect."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold">R</span>
                </div>
                <div>
                  <div className="font-semibold">Ravi Patel</div>
                  <div className="text-sm opacity-80">Fruit Lover Subscriber</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}