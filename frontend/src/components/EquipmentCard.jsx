import React from 'react';
import { Link } from 'react-router-dom';

export default function EquipmentCard({ item, onAdd }) {
  const discountPrice = item.originalPrice ? 
    Math.round(item.price - (item.price * item.discount / 100)) : 
    item.price;

  return (
    <div className='bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow w-72 m-2'>
      <Link to={`/product/${item._id}`}>
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
          <img 
            src={item.mainImage || item.images?.[0] || '/placeholder.jpg'} 
            alt={item.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
      </Link>
      
      <div className="space-y-2">
        <Link to={`/product/${item._id}`} className="block">
          <h4 className='font-semibold text-gray-900 hover:text-blue-600 line-clamp-2'>{item.name}</h4>
        </Link>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="capitalize">{item.category}</span>
          <div className="flex items-center">
            <span className="text-yellow-400">⭐</span>
            <span className="ml-1">{item.rating?.toFixed?.(1) ?? item.rating}</span>
            <span className="ml-1">({item.reviewCount || 0})</span>
          </div>
        </div>
        
        <p className='text-sm text-gray-700 line-clamp-2'>{item.description}</p>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-green-600">₹{discountPrice.toLocaleString()}</span>
              {item.originalPrice && (
                <span className="text-sm text-gray-500 line-through">₹{item.originalPrice.toLocaleString()}</span>
              )}
            </div>
            {item.discount > 0 && (
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                {item.discount}% OFF
              </span>
            )}
          </div>
          <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
        </div>
        
        <div className="flex space-x-2">
          <button 
            disabled={item.quantity <= 0} 
            onClick={() => onAdd(item)} 
            className='flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          >
            Add to Cart
          </button>
          <Link 
            to={`/product/${item._id}`}
            className='bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors'
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
