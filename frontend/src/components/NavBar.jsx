import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar({ user, setUser }) {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    nav('/login');
  };
  return (
    <nav className='bg-white shadow-sm p-4'>
      <div className='container mx-auto flex justify-between'>
        <div className='space-x-4'>
          <img src="/farm.jpg" alt="AgriEqi" className="h-10 w-auto inline-block mr-2 rounded" />
          <Link to='/' className='font-semibold text-lg'>Agri Inventory</Link>
          <Link to='/shop' className='text-sm text-gray-700 hover:text-blue-600'>Shop</Link>
          {user?.role === 'admin' && (
            <Link to='/admin' className='text-sm text-gray-700 hover:text-blue-600'>Admin</Link>
          )}
          {user?.role === 'manager' && (
            <Link to='/manager' className='text-sm text-gray-700 hover:text-blue-600'>Manager</Link>
          )}
          {user?.role === 'customer' && (
            <Link to='/customer' className='text-sm text-gray-700 hover:text-blue-600'>My Orders</Link>
          )}
          <Link to='/docs/usecase' className='text-sm text-gray-600 hover:text-blue-600'>Usecase</Link>
        </div>
        <div>
          {user ? (
            <div className='flex items-center space-x-3'>
              <span className='text-sm'>{user.name} ({user.role})</span>
              <button onClick={logout} className='bg-red-500 text-white px-3 py-1 rounded'>Logout</button>
            </div>
          ) : (
            <div className='space-x-3'>
              <Link to='/login' className='text-sm text-blue-600'>Login</Link>
              <Link to='/register' className='text-sm text-blue-600'>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
