import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex items-center space-x-4 py-6 border-b border-gray-200">
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 rounded-md object-cover"
      />
      
      <div className="flex-1">
        <h3 className="text-lg font-medium text-charcoal-800">{item.name}</h3>
        <p className="text-charcoal-600">${item.price}</p>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        >
          <Minus size={16} className="text-red-600" />
        </button>
        
        <span className="w-12 text-center font-medium text-charcoal-800">
          {item.quantity}
        </span>
        
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="p-1 rounded-md hover:bg-red-500 transition-colors"
        >
          <Plus size={16} className="text-green-600" />
        </button>
      </div>

      <div className="text-lg font-semibold text-charcoal-800 w-20 text-right">
        ${(item.price * item.quantity).toFixed(2)}
      </div>

      <button
        onClick={() => onRemove(item.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;