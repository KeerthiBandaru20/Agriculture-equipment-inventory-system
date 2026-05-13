import React, { useState } from 'react';
import API, { setAuthToken } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setAuthToken(res.data.token);
      setUser(res.data.user);
      if (res.data.user.role === 'admin') nav('/admin');
      else if(res.data.user.role === 'manager') nav('/manager');
      else nav('/shop');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-100 to-blue-100 relative">
      <div className="absolute top-0 left-0 w-full h-64 bg-cover bg-center opacity-30" style={{backgroundImage: "url('/farm.jpg')"}}></div>
      <div className="relative z-10 w-full max-w-md mx-auto bg-white bg-opacity-90 rounded-lg shadow-lg p-8 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-green-700 mb-2">Welcome to Agri Inventory</h2>
        <p className="mb-6 text-gray-600 text-center">Login to access your dashboard and manage agriculture equipment and orders.</p>
        <h3 className="text-xl font-bold mb-4">Login</h3>
        <form onSubmit={submit} className="space-y-4 w-full flex flex-col items-center">
          <input className="w-full p-3 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full p-3 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="bg-blue-600 text-white px-6 py-2 rounded w-full font-semibold" type="submit">Login</button>
        </form>
        <div className="mt-4 w-full text-right">
          <Link to="/forgot-password" className="text-sm text-blue-500 hover:underline">Forgot password?</Link>
        </div>
      </div>
    </div>
  );
}
