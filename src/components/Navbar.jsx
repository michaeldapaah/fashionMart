import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X } from 'lucide-react';

const Navbar = ({ cartItemsCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-charcoal-800 tracking-tight">
              Luxe<span className="text-gold-400">Fashion</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-gold-400 border-b-2 border-gold-400' 
                    : 'text-charcoal-700 hover:text-gold-400'
                }`}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/shop') 
                    ? 'text-gold-400 border-b-2 border-gold-400' 
                    : 'text-charcoal-700 hover:text-gold-400'
                }`}
              >
                Shop
              </Link>
            </div>
          </div>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-charcoal-700 hover:text-gold-400 transition-colors">
              <User size={20} />
            </Link>
            <Link to="/cart" className="text-charcoal-700 hover:text-gold-400 transition-colors relative">
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-charcoal-700 hover:text-gold-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-100">
              <Link
                to="/"
                className={`block px-3 py-2 text-base font-medium ${
                  isActive('/') ? 'text-gold-400' : 'text-charcoal-700 hover:text-gold-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className={`block px-3 py-2 text-base font-medium ${
                  isActive('/shop') ? 'text-gold-400' : 'text-charcoal-700 hover:text-gold-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/cart"
                className="block px-3 py-2 text-base font-medium text-charcoal-700 hover:text-green-400 flex items-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Cart
                {cartItemsCount > 0 && (
                  <span className="ml-2 bg-gold-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
              <Link
                to="/login"
                className="block px-3 py-2 text-base font-medium text-charcoal-700 hover:text-gold-400"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;