import React, { useState } from 'react';
import API, { setAuthToken } from '../api/api';
import { Link, useNavigate } from 'react-router-dom';

export default function Register({ setUser }) {
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [pwd,setPwd]=useState('');
  const nav = useNavigate();

  const submit=async e=>{
    e.preventDefault();
    try{
      const res = await API.post('/auth/register', { name, email, password: pwd });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setAuthToken(res.data.token);
      setUser(res.data.user);
      nav('/');
    }catch(err){ alert(err.response?.data?.msg || 'Register failed'); }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-100 to-blue-100 relative">
      <div className="absolute top-0 left-0 w-full h-64 bg-cover bg-center opacity-30" style={{backgroundImage: "url('/farm.jpg')"}}></div>
      <div className="relative z-10 w-full max-w-md mx-auto bg-white bg-opacity-90 rounded-lg shadow-lg p-8 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-green-700 mb-2">Join Agri Inventory</h2>
        <p className="mb-6 text-gray-600 text-center">Create your account to browse equipment and place orders.</p>
        <h3 className="text-xl font-bold mb-4">Register</h3>
        <form onSubmit={submit} className='space-y-4 w-full flex flex-col items-center'>
          <input className='w-full p-3 border rounded' placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className='w-full p-3 border rounded' placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className='w-full p-3 border rounded' placeholder="Password" type="password" value={pwd} onChange={e=>setPwd(e.target.value)} />
          <button className="bg-green-600 text-white px-6 py-2 rounded w-full font-semibold" type="submit">Create Account</button>
        </form>
        <div className="mt-4 w-full text-right">
          <Link to="/login" className="text-sm text-blue-500 hover:underline">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}
