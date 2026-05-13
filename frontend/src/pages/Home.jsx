import React, { useEffect, useState } from 'react';
import API from '../api/api';
import EquipmentCard from '../components/EquipmentCard';

export default function Home(){
  const [items, setItems] = useState([]);
  useEffect(()=> {
    API.get('/equipment').then(res=> setItems(res.data)).catch(err=> console.error(err));
  },[]);
  const handleAdd = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({ equipment: item._id, quantity: 1, price: item.price, name: item.name });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  };
  return (
    <div className='container mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-4'>Equipment Catalog</h2>
      <div className='flex flex-wrap'>
        {items.map(it=> <EquipmentCard key={it._id} item={it} onAdd={handleAdd} />)}
      </div>
    </div>
  );
}
