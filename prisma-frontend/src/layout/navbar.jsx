import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiUser, FiX, FiLogOut, FiClock, FiChevronDown, FiLayout } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // State untuk deteksi scroll
  const [isScrolled, setIsScrolled] = useState(false);
  
  // State untuk autentikasi dan UI Menu
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Efek untuk mendeteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Efek untuk mengecek status login & menutup menu saat pindah halaman
  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem('user_data');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };
    checkAuth();
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  // Efek untuk menutup dropdown jika diklik di luar kotak
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fungsi Logout
  const handleLogout = () => {
    localStorage.removeItem('token'); // Sesuaikan dengan key yang Anda gunakan saat login
    localStorage.removeItem('user_data');
    setUser(null);
    navigate('/login');
  };

  // Fungsi untuk menentukan Link Dashboard berdasarkan Role staf
  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin': return '/admin';
      case 'owner': return '/owner';
      case 'accounting': return '/accountant';
      case 'housekeeping': return '/housekeeping';
      default: return null; // Tamu tidak punya link dashboard staf
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Meeting', path: '/meeting' },
    { name: 'Promotion', path: '/promotion' },
  ];

  const staffDashboardLink = getDashboardLink();

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 font-inter transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#F8F5F0]/90 backdrop-blur-md shadow-sm border-b border-gray-200/50 py-3' 
          : 'bg-[#F8F5F0] py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* Kiri: Ikon Mobile & Logo (Logo Tetap Original) */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 hover:bg-gray-200/50 rounded-full transition-colors lg:hidden"
          >
            {isMobileMenuOpen ? <FiX className="text-2xl text-[#0a2e1f]" /> : <FiMenu className="text-2xl text-[#0a2e1f]" />}
          </button>
          
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/image/logo.png" 
              alt="Baaraka Syariah Hotel Logo" 
              className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover shadow-sm group-hover:scale-105 transition-transform"
            />
            <h1 className="font-ivy text-[1rem] md:text-[1.15rem] font-medium leading-tight text-[#0a2e1f]">
              Baaraka Syariah <br /> Hotel
            </h1>
          </Link>
        </div>

        {/* Tengah: Link Navigasi (Sembunyi di Mobile, Muncul di Desktop) */}
        <ul className="hidden lg:flex items-center gap-8">
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-[13px] uppercase tracking-widest font-bold transition-all duration-300 pb-1 ${
                    isActive 
                      ? 'border-b-2 border-[#c9a255] text-[#0a2e1f]' 
                      : 'border-b-2 border-transparent text-gray-500 hover:border-[#c9a255] hover:text-[#0a2e1f]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Kanan: Tombol Aksi & Autentikasi */}
        <div className="flex items-center gap-4 md:gap-6">
          
          {user ? (
            /* Tampilan jika SUDAH login (Desktop) */
            <div className="relative hidden md:flex items-center gap-4" ref={dropdownRef}>
              
              {/* TOMBOL DASHBOARD KHUSUS STAF */}
              {staffDashboardLink && (
                <Link 
                  to={staffDashboardLink}
                  className="flex items-center gap-2 bg-[#0a2e1f] hover:bg-[#061d13] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <FiLayout className="text-[#c9a255]" /> Dashboard
                </Link>
              )}

              {/* Tombol Dropdown Profil */}
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 text-sm font-bold text-[#0a2e1f] hover:text-[#c9a255] transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 bg-[#c9a255] rounded-full flex items-center justify-center text-white font-ivy text-sm shadow-sm">
                  {user.name.charAt(0)}
                </div>
                <span className="max-w-[100px] truncate">{user.name}</span>
                <FiChevronDown className={`text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu User */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-4 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-[slideUp_0.2s_ease-out]">
                  <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Role</p>
                    <p className="text-sm font-black text-[#0a2e1f] uppercase">{user.role || 'Guest'}</p>
                  </div>
                  <div className="p-2 flex flex-col gap-1">
                    {/* Sembunyikan Profil dan Riwayat jika dia adalah staf */}
                    {!staffDashboardLink && (
                      <>
                        <Link to="/guest/profile" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-gray-600 hover:text-[#c9a255] hover:bg-amber-50 rounded-xl transition-colors">
                          <FiUser /> Profil Saya
                        </Link>
                        <Link to="/history" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-gray-600 hover:text-[#c9a255] hover:bg-amber-50 rounded-xl transition-colors">
                          <FiClock /> Riwayat Reservasi
                        </Link>
                      </>
                    )}
                  </div>
                  <div className="p-2 border-t border-gray-50">
                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors w-full text-left"
                    >
                      <FiLogOut /> Keluar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Tampilan jika BELUM login (Desktop) */
            <Link to="/login" className="hidden md:flex items-center gap-2 text-sm font-bold text-[#0a2e1f] hover:text-[#c9a255] transition-colors">
              <FiUser className="text-lg" />
              <span>Sign In</span>
            </Link>
          )}

          <Link to="/rooms" className="bg-[#0a2e1f] hover:bg-[#061d13] text-white px-5 py-2.5 md:px-6 md:py-3 rounded-full font-bold text-xs md:text-sm tracking-wide transition-all shadow-md">
            BOOK NOW
          </Link>
        </div>

      </div>

      {/* --- PANEL MENU MOBILE --- */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 animate-[slideDown_0.2s_ease-out]">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item, index) => (
              <NavLink 
                key={index} 
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm uppercase tracking-widest font-bold transition-colors ${
                    isActive ? 'bg-gray-50 text-[#c9a255]' : 'text-gray-600 hover:bg-gray-50 hover:text-[#c9a255]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <div className="h-px bg-gray-100 my-4 mx-2"></div>

            {/* Menu Mobile - Auth Section */}
            {user ? (
              <div className="px-2">
                <div className="flex items-center gap-3 p-2 mb-2">
                  <div className="w-10 h-10 bg-[#c9a255] rounded-full flex items-center justify-center text-white font-ivy font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#0a2e1f] text-sm">{user.name}</p>
                    <p className="text-[10px] text-[#c9a255] font-bold uppercase tracking-widest">{user.role || 'Guest'}</p>
                  </div>
                </div>

                {/* Tombol Dashboard Mobile untuk Staf */}
                {staffDashboardLink && (
                  <Link to={staffDashboardLink} className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl text-sm font-bold bg-[#0a2e1f] text-[#c9a255]">
                    <FiLayout /> Dashboard {user.role}
                  </Link>
                )}

                {/* Sembunyikan Profil jika dia adalah staf */}
                {!staffDashboardLink && (
                  <>
                    <Link to="/guest/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-600 hover:text-[#c9a255] hover:bg-gray-50">
                      <FiUser /> Profil Saya
                    </Link>
                    <Link to="/history" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-600 hover:text-[#c9a255] hover:bg-gray-50">
                      <FiClock /> Riwayat Reservasi
                    </Link>
                  </>
                )}

                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rose-500 hover:bg-rose-50 w-full text-left mt-2">
                  <FiLogOut /> Keluar
                </button>
              </div>
            ) : (
              <div className="px-2 pb-2">
                <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-[#0a2e1f] bg-gray-50 hover:bg-gray-100 transition-colors">
                  <FiUser className="text-lg" /> Sign In / Log in
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;