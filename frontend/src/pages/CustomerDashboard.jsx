import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

export default function CustomerDashboard({ user }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  const [orders, setOrders] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [shippingAddress, setShippingAddress] = useState({
    name: user?.name || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  useEffect(()=> {
    API.get('/orders/my').then(r=> setOrders(r.data)).catch(()=>{});
  },[]);

  const updateCartQuantity = (index, newQuantity) => {
    if (newQuantity <= 0) {
      const newCart = cart.filter((_, i) => i !== index);
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    } else {
      const newCart = [...cart];
      newCart[index].quantity = newQuantity;
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const placeOrder = async () => {
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.pincode) {
      alert('Please fill in shipping address');
      return;
    }
    
    try {
      const items = cart.map(c => ({ equipment: c.equipment, quantity: c.quantity }));
      const res = await API.post('/orders', { 
        items, 
        paymentMethod,
        shippingAddress 
      });
      alert('Order placed: ' + res.data.orderNumber + (res.data.payment ? ` | Payment: ${res.data.payment.status}` : ''));
      localStorage.removeItem('cart');
      setCart([]);
      setOrders([res.data, ...orders]);
    } catch(e) {
      alert(e.response?.data?.msg || e.message);
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      case 'processing': return 'text-purple-600 bg-purple-100';
      case 'shipped': return 'text-indigo-600 bg-indigo-100';
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className='container mx-auto p-6 space-y-8'>
      <h2 className='text-3xl font-bold text-gray-900'>Customer Dashboard</h2>
      
      {/* Cart Section */}
      <div className='bg-white rounded-lg shadow p-6'>
        <h3 className='text-xl font-semibold mb-4'>Shopping Cart ({cart.length} items)</h3>
        
        {cart.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">Your cart is empty</p>
            <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-4 p-4 border rounded-lg">
                <img 
                  src={item.image || '/placeholder.jpg'} 
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.brand}</p>
                  <p className="text-lg font-semibold text-green-600">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                  >-</button>
                  <span className="w-12 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                  >+</button>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <button 
                    onClick={() => removeFromCart(idx)}
                    className="text-red-500 text-sm hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            
            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Total: ₹{getTotalPrice().toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Section */}
      {cart.length > 0 && (
        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-xl font-semibold mb-4'>Checkout</h3>
          
          {/* Shipping Address */}
          <div className="mb-6">
            <h4 className="font-medium mb-3">Shipping Address</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                className="p-3 border rounded" 
                placeholder="Full Name" 
                value={shippingAddress.name}
                onChange={e => setShippingAddress({...shippingAddress, name: e.target.value})}
              />
              <input 
                className="p-3 border rounded" 
                placeholder="Phone Number" 
                value={shippingAddress.phone}
                onChange={e => setShippingAddress({...shippingAddress, phone: e.target.value})}
              />
              <input 
                className="p-3 border rounded md:col-span-2" 
                placeholder="Street Address" 
                value={shippingAddress.street}
                onChange={e => setShippingAddress({...shippingAddress, street: e.target.value})}
              />
              <input 
                className="p-3 border rounded" 
                placeholder="City" 
                value={shippingAddress.city}
                onChange={e => setShippingAddress({...shippingAddress, city: e.target.value})}
              />
              <input 
                className="p-3 border rounded" 
                placeholder="State" 
                value={shippingAddress.state}
                onChange={e => setShippingAddress({...shippingAddress, state: e.target.value})}
              />
              <input 
                className="p-3 border rounded" 
                placeholder="Pincode" 
                value={shippingAddress.pincode}
                onChange={e => setShippingAddress({...shippingAddress, pincode: e.target.value})}
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <h4 className="font-medium mb-3">Payment Method</h4>
            <select 
              className='p-3 border rounded w-full' 
              value={paymentMethod} 
              onChange={e=>setPaymentMethod(e.target.value)}
            >
              <option value='COD'>Cash on Delivery</option>
              <option value='card'>Credit/Debit Card</option>
              <option value='upi'>UPI</option>
            </select>
          </div>

          <button 
            onClick={placeOrder} 
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors'
          >
            Place Order - ₹{getTotalPrice().toLocaleString()}
          </button>
        </div>
      )}

      {/* Orders Section */}
      <div className='bg-white rounded-lg shadow p-6'>
        <h3 className='text-xl font-semibold mb-4'>Your Orders</h3>
        
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium">Order #{order.orderNumber || order._id}</h4>
                    <p className="text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">₹{order.total?.toLocaleString()}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status?.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    Items: {order.items?.length || 0} • 
                    Payment: {order.paymentStatus || 'Pending'}
                  </p>
                  {order.expectedDelivery && (
                    <p className="text-sm text-gray-600">
                      Expected Delivery: {new Date(order.expectedDelivery).toLocaleDateString()}
                    </p>
                  )}
                  {order.trackingNumber && (
                    <p className="text-sm text-blue-600">
                      Tracking: {order.trackingNumber}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
