import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('auth_token');
  const userDataString = localStorage.getItem('user_data');
  const user = userDataString ? JSON.parse(userDataString) : null;

  // Skenario 1: Jika belum login sama sekali, lempar ke halaman Login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Skenario 2: Jika sudah login, TAPI rolenya tidak diizinkan mengakses URL ini
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Arahkan kembali ke dashboard masing-masing sesuai rolenya
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (user.role === 'owner') return <Navigate to="/owner" replace />;
    if (user.role === 'accounting') return <Navigate to="/accountant" replace />;
    if (user.role === 'housekeeping') return <Navigate to="/housekeeping" replace />;
    
    
    // Jika rolenya guest/tamu, kembalikan ke beranda
    return <Navigate to="/unauthorized" replace />;
  }

  // Skenario 3: Jika login valid dan role sesuai, silakan masuk ke halaman yang dituju (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;