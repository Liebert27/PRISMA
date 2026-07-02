import React from 'react';
import { FiTag, FiClock, FiArrowRight, FiStar, FiGift } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Promotion = () => {
  // Data dummy untuk daftar promosi
  const promotions = [
    {
      id: 1,
      title: "Early Bird: Family Syariah Getaway",
      discount: "Diskon 20%",
      validUntil: "30 Juni 2026",
      image: "/image/Executive_room_1.webp",
      description: "Rencanakan liburan keluarga Anda lebih awal dan nikmati potongan harga eksklusif. Paket sudah termasuk sarapan prasmanan halal untuk 4 orang dan akses gratis ke seluruh fasilitas hotel.",
      code: "FAMILY20",
      featured: true
    },
    {
      id: 2,
      title: "Business Executive Package",
      discount: "Harga Spesial",
      validUntil: "Sepanjang Tahun",
      image: "/image/room.jpg",
      description: "Dirancang khusus untuk tamu bisnis. Nikmati fasilitas free laundry (2 potong/hari), akses WiFi prioritas, dan diskon 15% untuk penggunaan Meeting Room.",
      code: "BIZTRIP",
      featured: false
    },
    {
      id: 3,
      title: "Honeymoon Romantic Stay",
      discount: "Paket Bundling",
      validUntil: "31 Desember 2026",
      image: "/image/GRAND_DELUXE_01.jpg",
      description: "Rayakan momen pernikahan Anda dengan paket menginap romantis di Junior Suite. Termasuk dekorasi kamar spesial, kue bulan madu, dan makan malam romantis halal.",
      code: "HALALHONEYMOON",
      featured: false
    }
  ];

  const featuredPromo = promotions.find(p => p.featured);
  const regularPromos = promotions.filter(p => !p.featured);

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-32 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Header Section */}
      <div className="bg-[#0a2e1f] pt-28 pb-32 px-4 text-center relative overflow-hidden rounded-b-[3rem] shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#c9a255]/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
            <span className="text-[#c9a255] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <FiStar /> Penawaran Spesial
            </span>
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
          </div>
          <h1 className="font-ivy text-5xl md:text-6xl text-white leading-tight mb-6">
            Exclusive Offers
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Nikmati berbagai penawaran eksklusif dan paket menginap terbaik dari Baaraka Syariah Hotel. Pesan langsung melalui situs web kami untuk mendapatkan keuntungan maksimal.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 flex flex-col gap-12">
        
        {/* 2. Featured Promotion (Full Width) */}
        {featuredPromo && (
          <div className="bg-white rounded-[2.5rem] p-4 flex flex-col lg:flex-row gap-8 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-gray-100 group overflow-hidden">
            <div className="w-full lg:w-[55%] h-72 lg:h-[450px] rounded-[2rem] overflow-hidden relative">
              <img 
                src={featuredPromo.image} 
                alt={featuredPromo.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 bg-[#c9a255] text-white text-[11px] font-bold px-4 py-2 rounded-lg uppercase tracking-widest shadow-lg flex items-center gap-2">
                <FiGift /> Promo Utama
              </div>
            </div>

            <div className="w-full lg:w-[45%] flex flex-col justify-center py-6 lg:py-10 lg:pr-10">
              <div className="flex items-center gap-2 text-[#c9a255] font-bold text-sm tracking-widest uppercase mb-4">
                <FiTag className="text-lg" /> {featuredPromo.discount}
              </div>
              <h2 className="font-ivy text-4xl text-[#0a2e1f] mb-4 leading-tight">
                {featuredPromo.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {featuredPromo.description}
              </p>
              
              <div className="bg-[#F8F5F0] border border-gray-200 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Kode Promo</div>
                  <div className="font-mono text-xl font-bold text-[#0a2e1f] tracking-widest">{featuredPromo.code}</div>
                </div>
                <div className="hidden sm:block w-[1px] h-10 bg-gray-300"></div>
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                    <FiClock /> Berlaku Hingga
                  </div>
                  <div className="font-bold text-[#0a2e1f]">{featuredPromo.validUntil}</div>
                </div>
              </div>

              <Link to="/rooms" className="inline-flex items-center justify-center gap-2 bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold text-sm px-8 py-4 rounded-xl transition-colors shadow-lg shadow-[#0a2e1f]/20 uppercase tracking-wide w-full sm:w-auto">
                Gunakan Promo <FiArrowRight />
              </Link>
            </div>
          </div>
        )}

        {/* 3. Regular Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
          {regularPromos.map((promo) => (
            <div key={promo.id} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-500 border border-gray-100 overflow-hidden flex flex-col group">
              <div className="w-full h-64 overflow-hidden relative p-4 pb-0">
                <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                  <img 
                    src={promo.image} 
                    alt={promo.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#0a2e1f] text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-widest shadow-sm">
                    {promo.discount}
                  </div>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-ivy text-3xl text-[#0a2e1f] mb-3">{promo.title}</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                  <FiClock className="text-[#c9a255]" /> Berlaku s.d {promo.validUntil}
                </div>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-8 flex-grow">
                  {promo.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Kode Promo</span>
                    <span className="font-mono font-bold text-[#0a2e1f]">{promo.code}</span>
                  </div>
                  <Link to="/rooms" className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F8F5F0] hover:bg-[#c9a255] text-[#0a2e1f] hover:text-white transition-colors group/btn">
                    <FiArrowRight className="text-xl transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Promotion;