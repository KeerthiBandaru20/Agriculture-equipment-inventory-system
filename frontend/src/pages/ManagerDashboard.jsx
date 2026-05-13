import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function ManagerDashboard(){
  const [orders, setOrders] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [restockQty, setRestockQty] = useState({});
  const [statusUpdate, setStatusUpdate] = useState({});

  const load = () => {
    API.get('/orders').then(r=> setOrders(r.data)).catch(()=>{});
    API.get('/equipment').then(r=> setEquipment(r.data)).catch(()=>{});
  };
  useEffect(()=> { load(); },[]);

  const updateStatus = (id, status) => {
    API.put(`/orders/${id}/status`, { status }).then(r => {
      setOrders(orders.map(o => o._id === id ? r.data : o));
    });
  };

  const restock = (id) => {
    const qty = Number(restockQty[id] || 0);
    const target = equipment.find(e => e._id === id);
    if (!target) return;
    API.put(`/equipment/${id}`, { quantity: (target.quantity || 0) + qty }).then(()=> load());
  };

  const updateEqStatus = (id) => {
    const s = statusUpdate[id];
    if (!s) return;
    API.put(`/equipment/${id}`, { status: s }).then(()=> load());
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='container mx-auto p-6 space-y-6'>
        <div className='bg-white rounded-lg shadow p-6'>
          <h2 className='text-3xl font-bold text-gray-900 mb-2'>Manager Dashboard</h2>
          <p className='text-gray-600'>Manage orders, inventory, and equipment status</p>
        </div>

        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-lg font-semibold mb-4 text-gray-900'>Order Management</h3>
          {orders.length === 0 ? (
            <p className='text-gray-500 text-center py-8'>No orders to manage</p>
          ) : (
            <div className='space-y-4'>
              {orders.map(o=> (
                <div key={o._id} className='bg-gray-50 p-4 rounded-lg border'>
                  <div className='flex justify-between items-start mb-3'>
                    <div>
                      <p className='font-medium text-gray-900'>Order #{o.orderNumber || o._id}</p>
                      <p className='text-sm text-gray-600'>User: {o.user?.name}</p>
                      <p className='text-sm text-gray-600'>Total: ₹{o.total?.toLocaleString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      o.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      o.status === 'approved' ? 'bg-green-100 text-green-800' :
                      o.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {o.status?.toUpperCase()}
                    </span>
                  </div>
                  <div className='flex space-x-2'>
                    <button 
                      onClick={()=>updateStatus(o._id,'confirmed')} 
                      className='px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors'
                    >
                      Approve
                    </button>
                    <button 
                      onClick={()=>updateStatus(o._id,'cancelled')} 
                      className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors'
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-lg font-semibold mb-4 text-gray-900'>Inventory Management</h3>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {equipment.map(e=> (
              <div key={e._id} className='p-4 rounded-lg border bg-gray-50'>
                <div className='mb-3'>
                  <p className='font-medium text-gray-900'>{e.name}</p>
                  <p className='text-sm text-gray-600'>Qty: {e.quantity} • Status: {e.status}</p>
                  <p className='text-sm text-gray-600'>Price: ₹{e.price?.toLocaleString()}</p>
                </div>
                
                <div className='space-y-3'>
                  <div className='flex items-center space-x-2'>
                    <input 
                      className='p-2 border rounded-lg w-20 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                      placeholder='Qty' 
                      type='number'
                      value={restockQty[e._id]||''} 
                      onChange={ev=>setRestockQty({...restockQty,[e._id]: ev.target.value})} 
                    />
                    <button 
                      className='px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors' 
                      onClick={()=>restock(e._id)}
                    >
                      Restock
                    </button>
                  </div>
                  
                  <div className='flex items-center space-x-2'>
                    <select 
                      className='p-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-1' 
                      value={statusUpdate[e._id]||''} 
                      onChange={ev=>setStatusUpdate({...statusUpdate,[e._id]: ev.target.value})}
                    >
                      <option value=''>Update status…</option>
                      <option value='available'>Available</option>
                      <option value='checked-out'>Checked Out</option>
                      <option value='maintenance'>Maintenance</option>
                      <option value='discontinued'>Discontinued</option>
                    </select>
                    <button 
                      className='px-3 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors' 
                      onClick={()=>updateEqStatus(e._id)}
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
