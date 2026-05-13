import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import ProductDetail from './pages/ProductDetail';
import NavBar from './components/NavBar';
import { setAuthToken } from './api/api';

function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuthToken(token);
  }, []);

  return (
    <BrowserRouter>
      <NavBar user={user} setUser={setUser} />
      <Routes>
        {/* Redirect "/" to login if user is not logged in */}
        <Route
          path="/"
          element={user ? <Navigate to={`/${user.role}`} /> : <Navigate to="/login" />}
        />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route
          path="/admin"
          element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/manager"
          element={user?.role === 'manager' ? <ManagerDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/customer"
          element={user?.role === 'customer' ? <CustomerDashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route
          path="/docs/usecase"
          element={
            <div className='p-6'>
              <h3 className='text-xl font-bold'>Use Case Diagram</h3>
              <img src="/usecase.jpg" alt="usecase" className='max-w-full mt-4' />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
