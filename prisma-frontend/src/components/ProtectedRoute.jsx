import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const location = useLocation();
  const token = localStorage.getItem('token'); // Sesuaikan jika Anda pakai 'auth_token'
  
  // Gunakan try-catch untuk menghindari error JSON.parse jika data kosong/rusak
  let userData = null;
  try {
    userData = JSON.parse(localStorage.getItem('user_data'));
  } catch (e) {
    console.error("Gagal membaca data user dari storage");
  }

  const userRole = userData?.role?.toLowerCase().trim();

  // 1. Jika belum login, lempar ke halaman login
  if (!token || !userData) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Jika role tidak sesuai, lempar ke unauthorized atau home
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  // 3. INI KUNCI UTAMANYA: Gunakan <Outlet /> agar halaman di dalamnya (seperti AdminLayout) bisa dirender
  return <Outlet />;
};

export default ProtectedRoute;