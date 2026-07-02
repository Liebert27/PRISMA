import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiStar, FiAlertCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'; // Import konfigurasi axios
import heroImage from '../assets/hero.png';

const Login = () => {
  const navigate = useNavigate();
  
  // State untuk input form
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // State untuk UI
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(''); // Hapus error saat user mulai mengetik
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      // Panggil endpoint login Laravel
      const response = await api.post('/login', formData);
      
      // Simpan token dan data user ke localStorage
      localStorage.setItem('auth_token', response.data.access_token);
      localStorage.setItem('user_data', JSON.stringify(response.data.user));

      // Redirect berdasarkan role (contoh logika sederhana)
      const role = response.data.user.role;
      if (role === 'admin') navigate('/admin');
      else if (role === 'owner') navigate('/owner');
      else if (role === 'accounting') navigate('/accountant');
      else if (role === 'housekeeping') navigate('/housekeeping');
      else navigate('/rooms'); // Default untuk tamu

    } catch (error) {
      // Tangkap pesan error dari backend Laravel
      if (error.response && error.response.data.message) {
        setErrorMsg(error.response.data.message);
      } else {
        setErrorMsg('Terjadi kesalahan pada server. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#e9ecef] min-h-screen w-full flex justify-center items-center py-6 px-4 font-inter selection:bg-[#c9a255] selection:text-white">
      <div className="w-full max-w-[900px] bg-white rounded-[2rem] shadow-2xl flex overflow-hidden relative">
        
        {/* --- KIRI: BAGIAN GAMBAR --- */}
        <div className="hidden md:flex md:w-[45%] relative bg-[#0a2e1f]">
          <img src={heroImage} alt="Baaraka Hotel" className="absolute inset-0 w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f] via-transparent to-transparent opacity-80"></div>
          <div className="relative z-10 p-8 mt-auto text-white">
            <h2 className="text-3xl font-black font-ivy leading-tight mb-2">
              Let's go to a <br/> <span className="text-[#c9a255]">new journey</span>
            </h2>
            <p className="text-gray-300 text-xs tracking-wide">Baaraka Syariah Hotel</p>
          </div>
        </div>

        {/* --- KANAN: BAGIAN FORM LOGIN --- */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-8 sm:p-10 relative bg-white z-10 md:-ml-6 md:rounded-l-[2rem] md:shadow-[-15px_0_30px_rgba(0,0,0,0.1)]">
          <div className="w-full max-w-[360px]">
            
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-3xl font-black text-[#0a2e1f] mb-1.5 font-ivy tracking-tight">Log in</h2>
              <p className="text-gray-500 text-sm">Masuk untuk mengelola reservasi Anda.</p>
            </div>

            {/* Tampilkan pesan error jika ada */}
            {errorMsg && (
              <div className="mb-6 p-3 bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold rounded-xl flex items-center gap-2">
                <FiAlertCircle className="text-base flex-shrink-0" />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="text-gray-400 text-lg" />
                  </div>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Masukkan Email"
                    className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Password</label>
                  <Link to="/forgot-password" className="text-[11px] font-bold text-[#c9a255] hover:text-[#0a2e1f] transition-colors">Lupa Password?</Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="text-gray-400 text-lg" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Masukkan Password"
                    className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-10 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-2 flex items-center text-gray-400 hover:text-[#c9a255] transition-colors"
                  >
                    {showPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-[#0a2e1f] hover:bg-[#061d13] disabled:bg-gray-400 text-white font-bold text-sm tracking-wide py-3.5 rounded-xl shadow-lg shadow-[#0a2e1f]/20 transition-all active:scale-95 mt-4 flex justify-center items-center"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "Log in"
                )}
              </button>
            </form>

            <div className="mt-8 text-center md:text-left text-sm text-gray-600">
              Belum punya akun? <Link to="/register" className="text-[#c9a255] font-bold hover:text-[#0a2e1f] transition-colors">Sign up</Link>
            </div>
            <div className="mt-6 text-center md:text-left">
               <Link to="/rooms" className="inline-block text-xs font-bold text-gray-400 hover:text-[#c9a255] transition-colors underline decoration-gray-300 hover:decoration-[#c9a255] underline-offset-4">
                 Masuk sebagai Tamu / Guest
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;