import React from 'react';
import { FiCheckCircle, FiHome, FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const CheckoutSuccess = () => {
  return (
    <div className="bg-[#F8F5F0] min-h-screen flex items-center justify-center p-4 font-inter">
      <div className="bg-white rounded-[2rem] shadow-xl shadow-[#0a2e1f]/5 max-w-md w-full p-8 md:p-10 text-center animate-[slideUp_0.4s_ease-out]">
        
        {/* Ikon Sukses */}
        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-50"></div>
          <FiCheckCircle className="text-emerald-500 text-5xl relative z-10" />
        </div>
        
        {/* Pesan Sukses */}
        <h1 className="text-3xl font-black text-[#0a2e1f] font-ivy mb-3">Pemesanan Berhasil!</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Alhamdulillah, reservasi Anda di <span className="font-bold text-[#c9a255]">Baaraka Syariah Hotel</span> telah terkonfirmasi. Bukti pemesanan akan segera dikirimkan ke email Anda. Kami sangat menantikan kedatangan Anda.
        </p>
        
        {/* Tombol Aksi */}
        <div className="flex flex-col gap-3">
          {/* Catatan: Nanti tombol ini bisa diarahkan ke halaman "Riwayat Pesanan Tamu" jika fiturnya sudah dibuat */}
          <button 
            disabled 
            className="w-full bg-gray-50 text-gray-400 font-bold py-3.5 rounded-xl flex justify-center items-center gap-2 text-sm border border-gray-200 uppercase tracking-wide cursor-not-allowed"
            title="Fitur riwayat pesanan akan segera hadir"
          >
            <FiFileText className="text-lg" /> Lihat Riwayat Pesanan
          </button>
          
          <Link 
            to="/" 
            className="w-full bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-[#0a2e1f]/20 active:scale-95 flex justify-center items-center gap-2 text-sm uppercase tracking-wide"
          >
            <FiHome className="text-lg" /> Kembali ke Beranda
          </Link>
        </div>

      </div>
    </div>
  );
};

export default CheckoutSuccess;