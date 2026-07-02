import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiShieldAlert, FiArrowLeft } from 'react-icons/fi';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F8F5F0] h-screen w-screen flex justify-center items-center py-6 px-4 font-inter text-center">
      <div className="w-full max-w-[440px] bg-white border border-gray-100 p-8 md:p-10 rounded-[2rem] shadow-sm flex flex-col items-center">
        
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm">
          <FiShieldAlert />
        </div>

        <h1 className="text-2xl font-black text-[#0a2e1f] font-ivy tracking-tight mb-2">Akses Ditolak</h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          Anda tidak memiliki kredensial atau hak akses yang sah untuk membuka halaman ini.
        </p>

        <button 
          onClick={() => navigate(-1)}
          className="w-full bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold text-sm py-3.5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-md"
        >
          <FiArrowLeft /> Kembali ke Halaman Sebelumnya
        </button>

      </div>
    </div>
  );
};

export default Unauthorized;