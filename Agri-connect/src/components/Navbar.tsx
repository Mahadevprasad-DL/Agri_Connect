import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Globe } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';
import { Language } from '../types';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { state, dispatch } = useAppContext();

  const handleLanguageChange = (language: Language) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
    setIsLanguageOpen(false);
  };

  const cartItemsCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', label: getTranslation(state.language, 'nav.home') },
    { id: 'farmers', label: getTranslation(state.language, 'nav.farmers') },
    { id: 'produce', label: getTranslation(state.language, 'nav.produce') },
    { id: 'subscription', label: getTranslation(state.language, 'nav.subscription') },
    { id: 'poll', label: getTranslation(state.language, 'nav.poll') },
    { id: 'stories', label: getTranslation(state.language, 'nav.stories') },
    { id: 'chat', label: getTranslation(state.language, 'nav.chat') }
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onPageChange('home')}
              className="text-2xl font-bold text-green-600 hover:text-green-700 transition-colors"
            >
              🌱 FarmConnect
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors"
              >
                <Globe className="h-5 w-5" />
                <span className="text-sm font-medium uppercase">{state.language}</span>
              </button>
              {isLanguageOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50">
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600"
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hi')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600"
                  >
                    हिन्दी
                  </button>
                  <button
                    onClick={() => handleLanguageChange('kn')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600"
                  >
                    ಕನ್ನಡ
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              onClick={() => onPageChange('cart')}
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => onPageChange('cart')}
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-600 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {/* Mobile Language Selector */}
              <div className="px-3 py-2">
                <div className="text-sm font-medium text-gray-700 mb-2">Language</div>
                <div className="space-y-1">
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className={`block w-full text-left px-2 py-1 text-sm rounded ${
                      state.language === 'en' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hi')}
                    className={`block w-full text-left px-2 py-1 text-sm rounded ${
                      state.language === 'hi' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    onClick={() => handleLanguageChange('kn')}
                    className={`block w-full text-left px-2 py-1 text-sm rounded ${
                      state.language === 'kn' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    ಕನ್ನಡ
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}