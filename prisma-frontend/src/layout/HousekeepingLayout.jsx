import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser } from 'react-icons/fi';

const HousekeepingLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* Top App Bar - Sangat Sederhana */}
      <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#17a2b8] rounded-full flex items-center justify-center text-white">
            <FiUser className="text-xl" />
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-bold text-gray-800 m-0">Housekeeping</h1>
            <span className="text-xs text-gray-500">Baaraka Syariah Hotel</span>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 active:scale-95 transition-all"
        >
          <FiLogOut className="text-xl" />
        </button>
      </header>

      {/* Area Konten Utama */}
      <main className="flex-1 p-4 w-full max-w-5xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default HousekeepingLayout;