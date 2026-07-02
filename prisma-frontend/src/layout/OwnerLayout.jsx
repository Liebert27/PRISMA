import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { FiLogOut, FiPieChart, FiTrendingUp, FiTag, FiBell } from 'react-icons/fi';

const OwnerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard Eksekutif', path: '/owner', icon: <FiPieChart /> },
    { name: 'Laporan Omzet', path: '/owner/laporan', icon: <FiTrendingUp /> },
    { name: 'Pengaturan Harga', path: '/owner/harga', icon: <FiTag /> },
  ];

  return (
    <div className="flex h-screen bg-[#f4f6f9] font-inter selection:bg-amber-500 selection:text-white overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#1e293b] text-gray-300 flex flex-col hidden md:flex flex-shrink-0 shadow-2xl relative z-20">
        
        <div className="p-6 flex items-center gap-3 border-b border-gray-700/50 bg-[#0f172a]">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center font-ivy font-bold text-xl text-white shadow-lg shadow-amber-500/20">
            P
          </div>
          <div>
            <h2 className="font-bold tracking-wide text-white text-sm">PRISMA</h2>
            <p className="text-[10px] text-amber-400 uppercase tracking-widest font-bold">Executive</p>
          </div>
        </div>
        
        <div className="p-6 border-b border-gray-700/50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-600 font-bold text-amber-500">
            O
          </div>
          <div>
            <div className="text-sm font-bold text-white">Owner / Direksi</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-pulse"></span> Online
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          <p className="uppercase text-[10px] tracking-widest font-bold text-gray-500 mt-2 mb-2 px-2">Menu Utama</p>
          
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                  isActive 
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30 font-bold' 
                    : 'text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={`text-lg ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {item.icon}
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-700/50">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium w-full text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
          >
            <FiLogOut className="text-lg" />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Top Navbar */}
        <header className="bg-white h-16 shadow-sm flex items-center justify-between px-6 lg:px-8 flex-shrink-0 z-10 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <span className="text-gray-800 font-black tracking-tight flex flex-col">
              Baaraka Syariah Hotel
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-amber-500 transition-colors">
              <FiBell className="text-xl" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      
    </div>
  );
};

export default OwnerLayout;