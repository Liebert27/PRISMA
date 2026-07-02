import React, { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone, FiAlertCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import heroImage from '../assets/hero.png';

const Register = () => {
  const navigate = useNavigate();

  // State untuk input form sesuai requirement backend Laravel
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: ''
  });

  // State untuk UI
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    // Validasi frontend dasar
    if (formData.password !== formData.password_confirmation) {
      setErrorMsg('Konfirmasi password tidak cocok!');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      // Panggil endpoint register Laravel
      await api.post('/register', formData);
      
      alert('Registrasi berhasil! Silakan login menggunakan akun baru Anda.');
      navigate('/login');

    } catch (error) {
      // Tangkap validasi error dari Laravel (misal: email sudah terdaftar)
      if (error.response && error.response.data.errors) {
        // Mengambil pesan error pertama dari object errors Laravel
        const firstErrorKey = Object.keys(error.response.data.errors)[0];
        setErrorMsg(error.response.data.errors[firstErrorKey][0]);
      } else if (error.response && error.response.data.message) {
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
      <div className="w-full max-w-[900px] max-h-[95vh] bg-white rounded-[2rem] shadow-2xl flex overflow-hidden relative">
        
        {/* --- KIRI: BAGIAN GAMBAR --- */}
        <div className="hidden md:flex md:w-[45%] relative bg-[#0a2e1f]">
          <img src={heroImage} alt="Baaraka Hotel" className="absolute inset-0 w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f] via-transparent to-transparent opacity-80"></div>
          <div className="relative z-10 p-8 mt-auto text-white">
            <h2 className="text-3xl font-black font-ivy leading-tight mb-2">
              Begin a <br/> <span className="text-[#c9a255]">new journey</span>
            </h2>
            <p className="text-gray-300 text-xs tracking-wide leading-relaxed">
              Bergabunglah bersama kami dan nikmati pengalaman menginap yang eksklusif.
            </p>
          </div>
        </div>

        {/* --- KANAN: BAGIAN FORM REGISTER --- */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-8 sm:p-10 relative bg-white z-10 md:-ml-6 md:rounded-l-[2rem] md:shadow-[-15px_0_30px_rgba(0,0,0,0.1)] overflow-y-auto scrollbar-hide">
          <div className="w-full max-w-[360px] py-4">
            
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-3xl font-black text-[#0a2e1f] mb-1.5 font-ivy tracking-tight">Sign Up</h2>
              <p className="text-gray-500 text-sm">Buat akun untuk mendapatkan penawaran eksklusif.</p>
            </div>

            {/* Tampilkan pesan error jika ada */}
            {errorMsg && (
              <div className="mb-6 p-3 bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold rounded-xl flex items-center gap-2">
                <FiAlertCircle className="text-base flex-shrink-0" />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleRegister} className="flex flex-col gap-5">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-gray-400 text-lg" />
                  </div>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan Nama Anda"
                    className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Email</label>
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
                      placeholder="Email@domain.com"
                      className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-2 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">No. Telepon</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiPhone className="text-gray-400 text-lg" />
                    </div>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="08xxxxxx"
                      className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-2 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Password</label>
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
                    placeholder="Buat password"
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

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Konfirmasi Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="text-gray-400 text-lg" />
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"}
                    name="password_confirmation"
                    required
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    placeholder="Ulangi password"
                    className="w-full bg-white border-b-2 border-gray-200 py-2.5 pl-10 pr-10 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-2 flex items-center text-gray-400 hover:text-[#c9a255] transition-colors"
                  >
                    {showConfirmPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-[#0a2e1f] hover:bg-[#061d13] disabled:bg-gray-400 text-white font-bold text-sm tracking-wide py-3.5 rounded-xl shadow-lg shadow-[#0a2e1f]/20 transition-all active:scale-95 mt-2 flex justify-center items-center"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "Sign Up"
                )}
              </button>
            </form>

            <div className="mt-8 text-center md:text-left text-sm text-gray-600">
              Already have an account? <Link to="/login" className="text-[#c9a255] font-bold hover:text-[#0a2e1f] transition-colors">Log in</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;