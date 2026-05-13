import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/equipment/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.equipment === product._id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        equipment: product._id,
        quantity: quantity,
        price: product.price,
        name: product.name,
        image: product.mainImage || product.images?.[0],
        brand: product.brand
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  const buyNow = () => {
    addToCart();
    navigate('/customer');
  };

  if (loading) return <div className="container mx-auto p-6">Loading...</div>;
  if (!product) return <div className="container mx-auto p-6">Product not found</div>;

  const discountPrice = product.originalPrice ? 
    Math.round(product.price - (product.price * product.discount / 100)) : 
    product.price;

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img 
              src={product.mainImage || product.images?.[0] || '/placeholder.jpg'} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(0, 4).map((img, idx) => (
                <img key={idx} src={img} alt={`${product.name} ${idx + 1}`} 
                     className="aspect-square object-cover rounded border" />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-lg text-gray-600 mt-2">{product.brand} • {product.model}</p>
            
            {/* Rating */}
            <div className="flex items-center mt-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>
              <span className="ml-2 text-gray-600">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-green-600">₹{discountPrice.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount > 0 && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                  {product.discount}% OFF
                </span>
              )}
            </div>
            {product.originalPrice && (
              <p className="text-sm text-gray-600">You save ₹{(product.originalPrice - discountPrice).toLocaleString()}</p>
            )}
          </div>

          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Key Features</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Specifications</h3>
              <div className="bg-gray-50 p-4 rounded">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1">
                    <span className="font-medium">{key}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="font-medium">Quantity:</label>
              <div className="flex items-center border rounded">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 border-r hover:bg-gray-100"
                >-</button>
                <span className="px-4 py-2">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                  className="px-3 py-2 border-l hover:bg-gray-100"
                >+</button>
              </div>
              <span className="text-sm text-gray-600">
                {product.quantity} available
              </span>
            </div>

            <div className="flex space-x-4">
              <button 
                onClick={addToCart}
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
              <button 
                onClick={buyNow}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Product Info */}
          <div className="bg-gray-50 p-4 rounded space-y-2">
            <div className="flex justify-between">
              <span className="font-medium">Category:</span>
              <span className="capitalize">{product.category}</span>
            </div>
            {product.subcategory && (
              <div className="flex justify-between">
                <span className="font-medium">Subcategory:</span>
                <span className="capitalize">{product.subcategory}</span>
              </div>
            )}
            {product.size && (
              <div className="flex justify-between">
                <span className="font-medium">Size:</span>
                <span>{product.size}</span>
              </div>
            )}
            {product.weight && (
              <div className="flex justify-between">
                <span className="font-medium">Weight:</span>
                <span>{product.weight}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-medium">Status:</span>
              <span className={`capitalize ${
                product.status === 'available' ? 'text-green-600' : 
                product.status === 'checked-out' ? 'text-red-600' : 
                'text-yellow-600'
              }`}>
                {product.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





