import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export default function AdminDashboard(){
  const [users, setUsers] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [ordersSummary, setOrdersSummary] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [eqForm, setEqForm] = useState({ name:'', description:'', category:'', price:'', quantity:'', rating:'' });

  const loadData = () => {
    API.get('/users').then(r=> setUsers(r.data)).catch(()=>{});
    API.get('/reports/inventory').then(r=> setInventory(r.data)).catch(()=>{});
    API.get('/reports/orders-summary').then(r=> setOrdersSummary(r.data)).catch(()=>{});
    API.get('/reports/revenue').then(r=> setRevenue(r.data)).catch(()=>{});
  };

  useEffect(()=> { loadData(); },[]);

  const updateUserRole = (id, role) => {
    API.put(`/users/${id}`, { role }).then(()=> loadData());
  };

  const createEquipment = (e) => {
    e.preventDefault();
    const payload = { 
      ...eqForm, 
      price: Number(eqForm.price||0), 
      quantity: Number(eqForm.quantity||0), 
      rating: Number(eqForm.rating||0),
      mainImage: '/products/placeholder.jpg',
      images: ['/products/placeholder.jpg']
    };
    API.post('/equipment', payload)
      .then(()=> { 
        setEqForm({ name:'', description:'', category:'', price:'', quantity:'', rating:'' }); 
        loadData(); 
        alert('Equipment added successfully!');
      })
      .catch(err => {
        alert('Error adding equipment: ' + (err.response?.data?.msg || err.message));
      });
  };

  const COLORS = ['#10b981','#3b82f6','#f59e0b','#ef4444'];
  const ordersData = ordersSummary ? [
    { name: 'Pending', value: ordersSummary.pending||0 },
    { name: 'Approved', value: ordersSummary.approved||0 },
    { name: 'Completed', value: ordersSummary.completed||0 },
  ] : [];
  const revenueData = (revenue?.byMethod||[]).map(d=> ({ name: d._id.toUpperCase(), total: d.total }));

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='container mx-auto p-6 space-y-6'>
        <div className='bg-white rounded-lg shadow p-6'>
          <h2 className='text-3xl font-bold text-gray-900 mb-2'>Admin Dashboard</h2>
          <p className='text-gray-600'>Manage users, equipment, and view system analytics</p>
        </div>

        <div className='grid md:grid-cols-2 gap-6'>
          <div className='bg-white rounded-lg shadow p-6'>
            <h3 className='text-lg font-semibold mb-4 text-gray-900'>Orders Status</h3>
            <div className='h-64'>
              <ResponsiveContainer width='100%' height='100%'>
                <PieChart>
                  <Pie data={ordersData} dataKey='value' nameKey='name' outerRadius={80} label>
                    {ordersData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className='bg-white rounded-lg shadow p-6'>
            <h3 className='text-lg font-semibold mb-4 text-gray-900'>Revenue by Method</h3>
            <div className='h-64'>
              <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={revenueData}>
                  <XAxis dataKey='name' />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey='total' fill='#3b82f6' />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className='mt-2 text-sm text-gray-600'>Total: ₹{revenue?.totalRevenue || 0}</p>
          </div>
        </div>

        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-lg font-semibold mb-4 text-gray-900'>Create New Equipment</h3>
          <form onSubmit={createEquipment} className='grid md:grid-cols-3 gap-4'>
            <input 
              className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Equipment Name' 
              value={eqForm.name} 
              onChange={e=>setEqForm({...eqForm,name:e.target.value})} 
              required
            />
            <input 
              className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Category' 
              value={eqForm.category} 
              onChange={e=>setEqForm({...eqForm,category:e.target.value})} 
              required
            />
            <input 
              className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Price (₹)' 
              type='number'
              value={eqForm.price} 
              onChange={e=>setEqForm({...eqForm,price:e.target.value})} 
              required
            />
            <input 
              className='p-3 border rounded-lg md:col-span-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Description' 
              value={eqForm.description} 
              onChange={e=>setEqForm({...eqForm,description:e.target.value})} 
              required
            />
            <input 
              className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Quantity' 
              type='number'
              value={eqForm.quantity} 
              onChange={e=>setEqForm({...eqForm,quantity:e.target.value})} 
              required
            />
            <input 
              className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
              placeholder='Rating (1-5)' 
              type='number'
              min='1'
              max='5'
              step='0.1'
              value={eqForm.rating} 
              onChange={e=>setEqForm({...eqForm,rating:e.target.value})} 
            />
            <button 
              className='p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg md:col-span-3 font-semibold transition-colors' 
              type='submit'
            >
              Add Equipment
            </button>
          </form>
        </div>

        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-lg font-semibold mb-4 text-gray-900'>User Management</h3>
          <div className='divide-y'>
            {users.map(u => (
              <div key={u._id} className='py-4 flex items-center justify-between'>
                <div>
                  <p className='font-medium text-gray-900'>{u.name}</p>
                  <p className='text-sm text-gray-600'>{u.email}</p>
                </div>
                <div className='flex items-center space-x-2'>
                  <select 
                    className='p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                    value={u.role} 
                    onChange={e=>updateUserRole(u._id, e.target.value)}
                  >
                    <option value='admin'>Admin</option>
                    <option value='manager'>Manager</option>
                    <option value='customer'>Customer</option>
                    <option value='employee'>Employee</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='bg-white rounded-lg shadow p-6'>
          <h3 className='text-lg font-semibold mb-4 text-gray-900'>Inventory Summary</h3>
          <div className='grid md:grid-cols-2 gap-4'>
            {inventory.map(i => (
              <div key={i._id} className='p-4 border rounded-lg bg-gray-50'>
                <p className='font-medium text-gray-900'>{i.name}</p>
                <p className='text-sm text-gray-600'>Qty: {i.quantity} • Status: {i.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
