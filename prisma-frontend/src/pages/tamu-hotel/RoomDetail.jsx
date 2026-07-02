import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiMaximize, FiUser, FiCheck, FiInfo, FiArrowLeft, FiStar } from 'react-icons/fi';

const RoomDetail = () => {
  const { id } = useParams();

  const room = {
    name: "Junior Suite",
    price: "3.200.000",
    size: "42m²",
    capacity: "2 Dewasa, 2 Anak",
    bed: "Super King Bed",
    image: "/image/GRAND_DELUXE_01.jpg",
    description: "Nikmati kemewahan dan ruang ekstra di Junior Suite kami. Dirancang dengan keanggunan klasik dan sentuhan modern, kamar ini menawarkan pemandangan kota yang menakjubkan, area tempat duduk terpisah yang nyaman, dan kamar mandi marmer luas dengan bathtub. Sempurna untuk bulan madu atau liburan keluarga yang tak terlupakan dengan standar pelayanan syariah.",
    amenities: [
      "Exclusive Lounge Access", "Buffet Breakfast untuk 4 Orang", 
      "Kamar Mandi Marmer & Bathtub", "Smart TV 55 Inch", 
      "Mesin Kopi Kapsul Premium", "High-Speed WiFi", 
      "Mini Bar (Halal Beverages)", "Layanan Kamar 24 Jam"
    ]
  };

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter selection:bg-[#c9a255] selection:text-white pt-24 md:pt-32">
      
      {/* 1. Header & Full Image Section */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        
        {/* Tombol Navigasi di Luar Gambar */}
        <div className="flex justify-between items-center mb-4">
          <Link to="/rooms" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#0a2e1f] transition-colors font-bold text-sm tracking-wide">
            <FiArrowLeft className="text-lg" /> Kembali ke Daftar Kamar
          </Link>
        </div>

        {/* Gambar Full (Tinggi dipangkas agar lebih proporsional) */}
        <div className="w-full h-[350px] md:h-[480px] bg-gray-200 rounded-[2rem] overflow-hidden shadow-xl relative border border-gray-100">
          <img 
            src={room.image} 
            alt={room.name} 
            className="w-full h-full object-cover"
          />
          
          {/* Badge hanya di sudut atas agar tidak menutupi tengah kamar */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6">
            <span className="flex items-center gap-2 bg-white/90 backdrop-blur-md text-[#0a2e1f] text-[10px] font-bold px-4 py-2 rounded-lg uppercase tracking-widest shadow-md">
              <FiStar className="text-[#c9a255]" /> Featured Room
            </span>
          </div>
        </div>
      </div>

      {/* 2. Content Area (Sekarang Berada Murni di Bawah Gambar) */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-6 lg:gap-10">
        
        {/* KOLOM KIRI: Detail Kamar */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100">
            
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h1 className="font-ivy text-3xl md:text-5xl text-[#0a2e1f] mb-5 leading-tight">{room.name}</h1>
              
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-[#F8F5F0] px-3 py-2 rounded-xl border border-gray-200">
                  <FiMaximize className="text-[#c9a255] text-lg" /> 
                  <span className="text-xs font-bold text-[#0a2e1f]">{room.size}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#F8F5F0] px-3 py-2 rounded-xl border border-gray-200">
                  <FiUser className="text-[#c9a255] text-lg" /> 
                  <span className="text-xs font-bold text-[#0a2e1f]">{room.capacity}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#F8F5F0] px-3 py-2 rounded-xl border border-gray-200">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mr-1">Tipe Kasur:</span>
                  <span className="text-xs font-bold text-[#0a2e1f]">{room.bed}</span>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xs font-bold tracking-widest text-[#c9a255] uppercase mb-3">Tentang Kamar Ini</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-[15px]">
                {room.description}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#c9a255] uppercase mb-4">Fasilitas Premium</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F8F5F0] transition-colors border border-transparent hover:border-gray-100">
                    <div className="w-7 h-7 rounded-full bg-[#c9a255]/10 flex items-center justify-center flex-shrink-0">
                      <FiCheck className="text-[#c9a255] text-xs" />
                    </div>
                    <span className="text-gray-700 font-medium text-[13px]">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* KOLOM KANAN: Sticky Booking Widget */}
        <div className="lg:w-1/3">
          <div className="bg-[#111111] rounded-[2rem] p-6 md:p-8 shadow-2xl sticky top-24 border border-[#333333] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#c9a255]/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="text-[10px] font-bold tracking-widest text-white/50 uppercase mb-1.5">Tarif Menginap</div>
              <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/10">
                <span className="text-3xl md:text-4xl font-bold text-[#c9a255] tracking-tight">Rp {room.price}</span>
                <span className="text-xs text-white/50 font-medium">/ malam</span>
              </div>

              {/* Syariah Note Box */}
              <div className="bg-white/5 border border-[#c9a255]/20 rounded-xl p-4 mb-6 flex gap-3 items-start backdrop-blur-sm">
                <FiInfo className="text-[#c9a255] text-xl flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-white/70 leading-relaxed">
                  Sesuai kebijakan syariah, pasangan yang menginap wajib menunjukkan <span className="font-bold text-[#c9a255]">buku nikah</span> atau KTP beralamat sama saat Check-in.
                </p>
              </div>

              <Link 
                to="/checkout" 
                className="block w-full bg-[#c9a255] hover:bg-[#b5914c] transition-colors text-[#111111] font-bold text-sm tracking-wide uppercase text-center py-4 rounded-xl shadow-[0_0_20px_rgba(201,162,85,0.3)]"
              >
                Lanjut Reservasi
              </Link>
              <p className="text-center text-[10px] text-white/40 mt-4">
                *Harga sudah termasuk pajak & layanan (21%)
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default RoomDetail;