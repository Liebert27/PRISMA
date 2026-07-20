import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { FiHome, FiDatabase, FiUsers, FiSettings, FiLogOut, FiBell, FiCheckSquare } from 'react-icons/fi';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [user, setUser] = useState({ name: 'Admin', role: 'admin' });

  // Ambil data user saat komponen dimuat
  useEffect(() => {
    const storedUser = localStorage.getItem('user_data');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_data');
    navigate('/login');
  };

  // --- PEMBARUAN MENU DI SINI ---
  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <FiHome /> },
    { name: 'Resepsionis (In/Out)', path: '/admin/frontdesk', icon: <FiCheckSquare /> }, // Menu Baru
    { name: 'Data Reservasi', path: '/admin/reservasi', icon: <FiDatabase /> },
    { name: 'Data Tamu', path: '/admin/tamu', icon: <FiUsers /> },
    { name: 'Pengaturan Kamar', path: '/admin/kamar', icon: <FiSettings /> },
  ];

  return (
    <div className="flex h-screen bg-[#F8F5F0] font-inter selection:bg-[#c9a255] selection:text-white overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0a2e1f] text-white flex flex-col shadow-2xl relative z-20">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-10 h-10 bg-[#c9a255] rounded-xl flex items-center justify-center font-ivy font-bold text-xl shadow-lg">
            B
          </div>
          <div>
            <h2 className="font-bold tracking-wide">Baaraka Hotel</h2>
            <p className="text-[10px] text-[#c9a255] uppercase tracking-widest font-bold">Admin Portal</p>
          </div>
        </div>

        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 font-bold uppercase">
            {user.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">{user.name}</p>
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Online
            </p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 px-2 mt-2">Menu Utama</p>
          
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                  isActive 
                    ? 'bg-[#c9a255] text-white shadow-lg shadow-[#c9a255]/30' 
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={`text-lg ${isActive ? 'text-white' : 'text-[#c9a255]'}`}>
                  {item.icon}
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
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
      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Topbar */}
        <header className="bg-white h-16 shadow-sm border-b border-gray-100 flex items-center justify-between px-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium text-gray-500">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <FiBell className="text-xl" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminLayout;