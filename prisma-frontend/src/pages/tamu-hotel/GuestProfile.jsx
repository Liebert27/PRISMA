import React, { useState, useEffect } from 'react';
import { 
  FiUser, FiMail, FiPhone, FiAward, FiClock, 
  FiSettings, FiLogOut, FiEdit2, FiMapPin, FiCalendar 
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const GuestProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Simulasi mengambil data pengguna (Tamu)
  useEffect(() => {
    const storedUser = localStorage.getItem('user_data');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Dummy data jika tidak ada di localStorage (untuk testing)
      setUser({
        name: 'Ahmad Faisal',
        email: 'ahmad.faisal@example.com',
        phone: '081234567890',
        role: 'guest',
        memberSince: 'Januari 2026',
        tier: 'Gold Member',
        points: 1250
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#F8F5F0]">
        <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-10 px-4 md:px-8 font-inter">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-[#0a2e1f] font-ivy tracking-tight mb-2">Member Dashboard</h1>
          <p className="text-sm text-gray-500">Kelola profil, lihat poin reward, dan pantau riwayat reservasi Anda.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* KOLOM KIRI: Kartu Profil & Menu */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            
            {/* Kartu Identitas Tamu */}
            <div className="bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden relative">
              {/* Latar Belakang Atas */}
              <div className="absolute top-0 left-0 w-full h-28 bg-[#0a2e1f]">
                {/* Ornamen Transparan */}
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/5 rounded-full"></div>
              </div>
              
              <div className="px-6 pb-6 pt-16 text-center relative z-10">
                <div className="relative mx-auto w-24 h-24 bg-white p-1.5 rounded-full mb-3 shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-[#c9a255] to-[#a38038] rounded-full flex items-center justify-center text-4xl font-ivy font-bold text-white uppercase">
                    {user.name.charAt(0)}
                  </div>
                </div>

                <h2 className="text-2xl font-black text-gray-800 tracking-tight">{user.name}</h2>
                <p className="text-sm text-gray-500 mb-4">{user.email}</p>

                {/* Badge Member */}
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-center justify-center gap-2 mb-6">
                  <FiAward className="text-amber-500 text-xl" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest leading-none mb-1">Status Keanggotaan</p>
                    <p className="font-bold text-[#0a2e1f] leading-none">{user.tier || 'Silver Member'}</p>
                  </div>
                </div>

                <button className="w-full bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-95">
                  <FiEdit2 /> Edit Profil Pribadi
                </button>
              </div>
            </div>

            {/* Menu Navigasi Samping */}
            <div className="bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-100 p-4">
              <nav className="flex flex-col gap-1">
                <button className="flex items-center gap-3 px-4 py-3.5 bg-[#c9a255]/10 text-[#c9a255] rounded-xl font-bold text-sm transition-colors">
                  <FiUser className="text-lg" /> Informasi Akun
                </button>
                <Link to="/guest/reservations" className="flex items-center gap-3 px-4 py-3.5 text-gray-500 hover:bg-gray-50 hover:text-gray-800 rounded-xl font-medium text-sm transition-colors">
                  <FiClock className="text-lg" /> Riwayat Reservasi
                </Link>
                <button className="flex items-center gap-3 px-4 py-3.5 text-gray-500 hover:bg-gray-50 hover:text-gray-800 rounded-xl font-medium text-sm transition-colors">
                  <FiSettings className="text-lg" /> Keaturan Keamanan
                </button>
                <div className="h-px bg-gray-100 my-2 mx-4"></div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3.5 text-rose-500 hover:bg-rose-50 rounded-xl font-bold text-sm transition-colors w-full text-left"
                >
                  <FiLogOut className="text-lg" /> Keluar Akun
                </button>
              </nav>
            </div>

          </div>

          {/* KOLOM KANAN: Konten Utama */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            {/* Kartu Poin Reward */}
            <div className="bg-gradient-to-r from-[#0a2e1f] to-[#124a33] rounded-[2rem] p-8 shadow-xl shadow-[#0a2e1f]/20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <FiAward className="text-[150px] text-white" />
              </div>
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-white font-bold text-lg mb-1">Baaraka Reward Points</h3>
                <p className="text-[#c9a255] text-sm font-medium">Tukarkan poin Anda dengan layanan gratis atau diskon kamar.</p>
              </div>
              <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 min-w-[140px] text-center">
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">Total Poin</p>
                <p className="text-3xl font-black text-white">{user.points || '0'}</p>
              </div>
            </div>

            {/* Form Informasi Pribadi (Read-Only/Display) */}
            <div className="bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-100 p-8">
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-lg font-bold text-[#0a2e1f] font-ivy">Detail Personal</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Nama Lengkap</label>
                  <div className="bg-gray-50 px-4 py-3.5 rounded-xl border border-gray-100 text-gray-800 font-medium text-sm flex items-center gap-3">
                    <FiUser className="text-gray-400" /> {user.name}
                  </div>
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Alamat Email</label>
                  <div className="bg-gray-50 px-4 py-3.5 rounded-xl border border-gray-100 text-gray-800 font-medium text-sm flex items-center gap-3">
                    <FiMail className="text-gray-400" /> {user.email}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Nomor Telepon</label>
                  <div className="bg-gray-50 px-4 py-3.5 rounded-xl border border-gray-100 text-gray-800 font-medium text-sm flex items-center gap-3">
                    <FiPhone className="text-gray-400" /> {user.phone || '-'}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Member Sejak</label>
                  <div className="bg-gray-50 px-4 py-3.5 rounded-xl border border-gray-100 text-gray-800 font-medium text-sm flex items-center gap-3">
                    <FiCalendar className="text-gray-400" /> {user.memberSince || 'Juni 2026'}
                  </div>
                </div>
              </div>
            </div>

            {/* Reservasi Terakhir Singkat */}
            <div className="bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-100 p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[#0a2e1f] font-ivy">Perjalanan Mendatang</h3>
                <Link to="/guest/reservations" className="text-xs font-bold text-[#c9a255] hover:text-[#0a2e1f] transition-colors">Lihat Semua</Link>
              </div>

              {/* Dummy Data Reservasi Aktif */}
              <div className="border border-gray-100 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:shadow-md transition-shadow group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 text-2xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <FiMapPin />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5 block">INV-20260618-001</span>
                    <h4 className="font-black text-gray-800 text-lg">Junior Suite Room</h4>
                    <p className="text-xs text-gray-500 mt-1">18 Juni 2026 - 20 Juni 2026</p>
                  </div>
                </div>
                <div className="w-full md:w-auto text-right">
                  <span className="inline-block px-3 py-1.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-emerald-200">
                    Terkonfirmasi
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default GuestProfile;