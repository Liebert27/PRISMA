import React from 'react';
import { FiCoffee, FiUsers, FiHeart, FiWifi, FiStar } from 'react-icons/fi';

const Facilities = () => {
  const facilitiesData = [
    {
      id: 1,
      title: "Restoran Halal Nusantara",
      icon: <FiCoffee className="text-2xl text-[#c9a255]" />,
      image: "/image/restaurant.webp", 
      description: "Nikmati hidangan lezat dengan sertifikasi halal resmi. Restoran kami menyajikan perpaduan kuliner khas Nusantara dan hidangan internasional yang dimasak oleh koki berpengalaman, cocok untuk sarapan keluarga maupun makan malam bisnis."
    },
    {
      id: 2,
      title: "Musholla Nyaman & Luas",
      icon: <FiHeart className="text-2xl text-[#c9a255]" />,
      image: "/image/Executive_room_1.webp",
      description: "Sebagai hotel bersyariah, kami menyediakan fasilitas Musholla yang bersih, luas, dan sejuk, lengkap dengan tempat wudhu terpisah untuk pria dan wanita. Arah kiblat yang akurat dan perlengkapan shalat yang selalu dijaga kebersihannya."
    },
    {
      id: 3,
      title: "Ruang Pertemuan (Meeting Room)",
      icon: <FiUsers className="text-2xl text-[#c9a255]" />,
      image: "/image/room.jpg", 
      description: "Fasilitas ruang pertemuan modern yang dirancang untuk mendukung produktivitas bisnis Anda. Dilengkapi dengan proyektor, sound system, dan akses internet berkecepatan tinggi, serta tata ruang yang dapat disesuaikan."
    },
    {
      id: 4,
      title: "High-Speed WiFi & Lounge",
      icon: <FiWifi className="text-2xl text-[#c9a255]" />,
      image: "/image/GRAND_DELUXE_01.jpg", 
      description: "Tetap terhubung selama Anda menginap. Kami menyediakan akses WiFi gratis berkecepatan tinggi di seluruh area hotel, termasuk di area lounge lobi yang nyaman untuk bersantai atau melakukan pekerjaan ringan."
    }
  ];

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-32 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Header Section (Emerald Background) */}
      <div className="bg-[#0a2e1f] pt-28 pb-32 px-4 text-center relative overflow-hidden rounded-b-[3rem] shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#c9a255]/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
            <span className="text-[#c9a255] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <FiStar /> Hotel Amenities
            </span>
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
          </div>
          <h1 className="font-ivy text-5xl md:text-6xl text-white leading-tight mb-6">
            Kenyamanan Ekstra
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Temukan berbagai fasilitas premium yang dirancang khusus untuk memenuhi kebutuhan ibadah, bisnis, dan liburan keluarga Anda dengan standar pelayanan syariah.
          </p>
        </div>
      </div>

      {/* 2. Facilities List (Alternating Layout) */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 flex flex-col gap-16 md:gap-24">
        {facilitiesData.map((facility, index) => (
          <div 
            key={facility.id} 
            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16 group`}
          >
            
            {/* Bagian Gambar */}
            <div className="w-full lg:w-1/2 h-72 md:h-96 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] relative border border-gray-100">
              <img 
                src={facility.image} 
                alt={facility.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Bagian Teks */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="bg-white shadow-sm border border-gray-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:-translate-y-2 duration-300">
                {facility.icon}
              </div>
              <h2 className="font-ivy text-3xl md:text-5xl text-[#0a2e1f] mb-6 leading-tight">
                {facility.title}
              </h2>
              <div className="w-12 h-1 bg-[#c9a255] mb-6 rounded-full"></div>
              <p className="text-gray-600 text-[15px] md:text-base leading-relaxed">
                {facility.description}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Facilities;