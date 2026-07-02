import React from 'react';
import { FiMaximize, FiUser, FiCheck, FiArrowRight, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Rooms = () => {
  // Data kamar yang disesuaikan dengan gambar yang Anda miliki
  const roomList = [
    {
      id: 1,
      name: "Superior Room",
      price: "650.000",
      size: "24m²",
      capacity: "2 Adults",
      bed: "Twin / King Bed",
      image: "/image/Executive_room_1.webp",
      description: "Kamar yang dirancang khusus dengan sentuhan modern minimalis, memberikan kenyamanan maksimal untuk perjalanan bisnis maupun liburan singkat Anda. Jendela besar menghadap langsung ke pemandangan kota.",
      amenities: ["Free High-Speed WiFi", "Breakfast for 2 Persons", "Smart TV 43 inch", "Coffee & Tea Maker"]
    },
    {
      id: 2,
      name: "Deluxe Room",
      price: "850.000",
      size: "32m²",
      capacity: "2 Adults, 1 Child",
      bed: "King Bed",
      image: "/image/room.jpg", 
      description: "Nikmati ruang yang lebih luas dengan area bersantai yang nyaman. Sangat ideal bagi keluarga kecil yang menginginkan kenyamanan ekstra dan fasilitas premium selama menginap di Baaraka Hotel.",
      amenities: ["Free High-Speed WiFi", "Breakfast for 2 Persons", "Mini Refrigerator", "City View Window"]
    },
    {
      id: 3,
      name: "Junior Suite",
      price: "3.200.000",
      size: "42m²",
      capacity: "2 Adults, 2 Children",
      bed: "Super King Bed",
      image: "/image/GRAND_DELUXE_01.jpg",
      description: "Tipe kamar eksklusif dengan pilihan tema unik: Aesthetic White, Luxury Colonial, dan European Classic. Dilengkapi ruang tamu terpisah, kamar mandi mewah, dan akses layanan personal 24 jam.",
      amenities: ["Exclusive Lounge Access", "Buffet Breakfast for 4", "Bathtub & Premium Amenities", "Smart TV 55 inch"]
    }
  ];

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Page Header (Dipadatkan padding vertikalnya) */}
      <div className="bg-[#0a2e1f] pt-24 pb-24 px-4 text-center relative overflow-hidden rounded-b-[2.5rem] shadow-xl">
        {/* Efek Cahaya Emas di Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#c9a255]/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
            <span className="text-[#c9a255] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <FiStar /> Akomodasi
            </span>
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
          </div>
          <h1 className="font-ivy text-4xl md:text-5xl text-white leading-tight mb-4">
            Signature Suites
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Temukan kedamaian dan kemewahan dalam setiap kamar kami. Dirancang dengan keanggunan klasik dan berpegang pada prinsip syariah untuk kenyamanan keluarga Anda.
          </p>
        </div>
      </div>

      {/* 2. Room List Section (Gap dan proporsi disesuaikan) */}
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20 flex flex-col gap-8">
        {roomList.map((room) => (
          <div 
            key={room.id} 
            className="bg-white rounded-[2rem] p-4 flex flex-col lg:flex-row gap-6 shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-gray-100 group"
          >
            
            {/* Bagian Gambar (Tinggi dikurangi, proporsi diubah) */}
            <div className="w-full lg:w-[40%] h-64 lg:h-[320px] rounded-[1.5rem] overflow-hidden relative">
              <img 
                src={room.image} 
                alt={room.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md">
                <span className="text-[10px] font-bold text-[#0a2e1f] uppercase tracking-widest">{room.bed}</span>
              </div>
            </div>

            {/* Bagian Detail Konten (Proporsi lebih besar) */}
            <div className="w-full lg:w-[60%] flex flex-col justify-center py-2 lg:py-4 lg:pr-6">
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-2 group-hover:text-[#c9a255] transition-colors">{room.name}</h2>
                  {/* Badges Info Cepat */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                    <div className="flex items-center gap-1.5"><FiMaximize className="text-[#c9a255]" /> {room.size}</div>
                    <div className="flex items-center gap-1.5"><FiUser className="text-[#c9a255]" /> {room.capacity}</div>
                  </div>
                </div>
                
                {/* Harga */}
                <div className="md:text-right bg-[#F8F5F0] md:bg-transparent p-3 md:p-0 rounded-xl md:rounded-none mt-2 md:mt-0">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Mulai Dari</div>
                  <div className="text-[#c9a255] font-bold text-2xl md:text-3xl tracking-tight">Rp {room.price}</div>
                  <div className="text-xs text-gray-400 mt-1">nett / malam</div>
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {room.description}
              </p>

              {/* Fasilitas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 mb-6">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-[13px] text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-[#c9a255]/10 flex items-center justify-center flex-shrink-0">
                      <FiCheck className="text-[#c9a255] text-xs" />
                    </div>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>

              {/* Tombol Aksi */}
              <div className="mt-auto flex flex-col sm:flex-row items-center gap-3 pt-5 border-t border-gray-100">
                <Link to="/checkout" className="w-full sm:w-auto bg-[#0a2e1f] hover:bg-[#061d13] transition-colors text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-[#0a2e1f]/20 text-center uppercase tracking-wide">
                  Pesan Sekarang
                </Link>
                <Link to={`/rooms/${room.id}`} className="w-full sm:w-auto px-6 py-3 rounded-xl text-[#c9a255] font-bold text-sm text-center hover:bg-[#c9a255]/10 transition-colors flex items-center justify-center gap-2 uppercase tracking-wide group/btn">
                  Lihat Detail 
                  <FiArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Rooms;