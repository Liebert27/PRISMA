import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'; 

const Login = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); 
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(''); 
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true); 
    setErrorMsg('');

    try {
      console.log("Mengirim data login ke backend...", formData);
      const response = await api.post('/login', formData);
      
      console.log("Respon Mentah dari Server:", response.data);

      const resData = response.data;
      
      const token = resData.token || resData.access_token || resData.accessToken || resData.data?.token || resData.data?.access_token;
      const user = resData.user || resData.data?.user || resData.data;

      if (token && user) {
        localStorage.setItem('token', token);
        localStorage.setItem('user_data', JSON.stringify(user));

        const userRole = user.role?.toLowerCase().trim() || 'guest';
        console.log("Login Sukses! Role terdeteksi:", userRole);

        if (userRole === 'admin') {
          navigate('/admin');
        } else if (userRole === 'owner') {
          navigate('/owner');
        } else if (userRole === 'accounting') {
          navigate('/accountant'); 
        } else if (userRole === 'housekeeping') {
          navigate('/housekeeping');
        } else {
          navigate('/'); 
        }
      } else {
        console.error("Data tidak lengkap. Isi response:", resData);
        setErrorMsg('Login berhasil, tapi format data server berbeda. Cek console!');
      }

    } catch (error) {
      console.error("Error eksekusi login:", error);
      if (error.response?.status === 422) {
        setErrorMsg("Email atau password tidak sesuai format/salah.");
      } else {
        setErrorMsg(error.response?.data?.message || 'Koneksi ke server gagal.');
      }
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <div className="bg-[#e9ecef] min-h-screen w-full flex justify-center items-center py-6 px-4 font-inter selection:bg-[#c9a255] selection:text-white">
      <div className="w-full max-w-[900px] bg-white rounded-[2rem] shadow-2xl flex overflow-hidden relative">
        
        {/* --- KIRI: BAGIAN BRANDING (Solid Background & Centered) --- */}
        <div className="hidden md:flex md:w-[45%] relative bg-[#0a2e1f] items-center justify-center p-8">
          <div className="relative z-10 flex flex-col items-center justify-center w-full text-center">
            <img 
              src="/image/logo.png" 
              alt="Logo Baaraka Syariah Hotel" 
              className="h-32 w-auto mb-6 object-contain drop-shadow-2xl"
              onError={(e) => {
                 e.target.style.display = 'none';
              }}
            />
            <h2 className="text-[#c9a255] text-xl font-black tracking-widest uppercase mb-3">
              Baaraka Syariah Hotel
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a255]/30 mb-3"></div>
            <p className="text-gray-400 text-xs tracking-widest uppercase">
              Portal Manajemen Sistem Terpadu
            </p>
          </div>
        </div>

        {/* --- KANAN: BAGIAN FORM LOGIN --- */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-8 sm:p-10 relative bg-white z-10 md:-ml-6 md:rounded-l-[2rem] md:shadow-[-15px_0_30px_rgba(0,0,0,0.1)]">
          <div className="w-full max-w-[360px]">
            
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-3xl font-black text-[#0a2e1f] mb-1.5 font-ivy tracking-tight">Log in</h2>
              <p className="text-gray-500 text-sm">Masuk untuk mengelola reservasi Anda.</p>
            </div>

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
                    type="password"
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
                className="w-full bg-[#0a2e1f] hover:bg-[#061d13] disabled:bg-[#0a2e1f]/70 text-white font-bold text-sm tracking-wide py-3.5 rounded-xl shadow-lg shadow-[#0a2e1f]/20 transition-all active:scale-95 mt-4 flex justify-center items-center"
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