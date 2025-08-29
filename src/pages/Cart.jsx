import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-24 w-24 text-gray-300 mb-6" />
          <h2 className="text-3xl font-bold text-charcoal-800 mb-4">Your cart is empty</h2>
          <p className="text-xl text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center bg-gold-400 text-charcoal-800 px-6 py-3 rounded-md text-lg font-semibold hover:bg-gold-500 transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal-800 mb-4">Shopping Cart</h1>
        <Link
          to="/shop"
          className="inline-flex items-center text-gold-400 hover:text-gold-500 font-medium"
        >
          <ArrowLeft className="mr-1" size={18} />
          Continue Shopping
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Cart Items */}
        <div className="p-6">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        {/* Cart Summary */}
        <div className="border-t border-gray-200 bg-gray-50 p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-charcoal-800">Subtotal:</span>
            <span className="text-2xl font-bold text-charcoal-800">${total.toFixed(2)}</span>
          </div>
          
          <div className="text-sm text-gray-600 mb-6">
            <p>Shipping and taxes calculated at checkout</p>
          </div>

          <div className="space-y-3">
            <Link
              to="/checkout"
              className="w-full bg-charcoal-800 text-white py-3 px-6 rounded-md text-lg font-semibold hover:bg-gold-400 hover:text-charcoal-800 transition-colors block text-center"
            >
              Proceed to Checkout
            </Link>
            
            <Link
              to="/shop"
              className="w-full bg-gray-200 text-charcoal-800 py-3 px-6 rounded-md text-lg font-medium hover:bg-gray-300 transition-colors block text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;