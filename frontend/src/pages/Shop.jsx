import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

export default function Shop(){
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [wishlist, setWishlist] = useState(() => new Set(JSON.parse(localStorage.getItem('wishlist')||'[]')));

  useEffect(()=>{
    API.get('/equipment').then(r=> setItems(r.data)).catch(()=>{});
  },[]);

  const toggleWishlist = (id) => {
    const next = new Set(wishlist);
    if (next.has(id)) next.delete(id); else next.add(id);
    setWishlist(next);
    localStorage.setItem('wishlist', JSON.stringify(Array.from(next)));
  };

  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(c => c.equipment === item._id);
    if (existing) existing.quantity += 1; else cart.push({ equipment: item._id, quantity: 1, price: item.price, name: item.name, image: item.mainImage || item.images?.[0], brand: item.brand });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  };

  const categories = useMemo(()=> {
    const set = new Set(items.map(i=> i.category));
    return ['all', ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(()=> {
    return items.filter(i=> {
      const matchCategory = category === 'all' ? true : i.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery = q.length === 0 ? true : (
        (i.name||'').toLowerCase().includes(q) ||
        (i.brand||'').toLowerCase().includes(q) ||
        (i.description||'').toLowerCase().includes(q) ||
        (i.tags||[]).some(t => (t||'').toLowerCase().includes(q))
      );
      return matchCategory && matchQuery;
    });
  }, [items, query, category]);

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-3 md:space-y-0">
          <input
            className="flex-1 p-3 border rounded-lg"
            placeholder="Search for seeds, tractors, tools..."
            value={query}
            onChange={e=> setQuery(e.target.value)}
          />
          <select className="p-3 border rounded-lg w-full md:w-64" value={category} onChange={e=> setCategory(e.target.value)}>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <Link to="/customer" className="p-3 px-5 bg-blue-600 text-white rounded-lg">Cart</Link>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map(item => {
          const discountPrice = item.originalPrice ? Math.round(item.price - (item.price * (item.discount||0) / 100)) : item.price;
          const wished = wishlist.has(item._id);
          return (
            <div key={item._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-3">
              <div className="relative">
                <button aria-label="wishlist" onClick={()=>toggleWishlist(item._id)} className={`absolute right-2 top-2 text-xl ${wished ? 'text-red-500' : 'text-gray-400'}`}>
                  {wished ? '❤' : '♡'}
                </button>
                <Link to={`/product/${item._id}`}>
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img src={item.mainImage || item.images?.[0] || '/placeholder.jpg'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                </Link>
              </div>
              <div className="mt-3 space-y-2">
                <Link to={`/product/${item._id}`} className="block font-semibold hover:text-blue-600 line-clamp-2">{item.name}</Link>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span className="capitalize">{item.category}</span>
                  <span>
                    <span className="text-yellow-400">★</span>
                    <span className="ml-1">{(item.rating ?? 0).toFixed ? item.rating.toFixed(1) : item.rating}</span>
                  </span>
                </div>
                <p className="text-sm text-gray-700 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600 font-bold text-lg">₹{discountPrice?.toLocaleString?.() ?? discountPrice}</span>
                    {item.originalPrice && <span className="text-gray-500 line-through">₹{item.originalPrice.toLocaleString()}</span>}
                    {item.discount > 0 && <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">{item.discount}% OFF</span>}
                  </div>
                  <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                </div>
                <div className="flex space-x-2">
                  <button disabled={item.quantity <= 0} onClick={()=> addToCart(item)} className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm disabled:opacity-50">Add to Cart</button>
                  <Link to={`/product/${item._id}`} className="px-3 py-2 bg-gray-800 text-white rounded text-sm">View</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}




