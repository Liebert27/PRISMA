import React from 'react';
import { FiUsers, FiMaximize, FiCheckCircle, FiPhoneCall, FiCoffee, FiMonitor, FiStar } from 'react-icons/fi';

const Meeting = () => {
  const meetingRooms = [
    {
      id: 1,
      name: "Executive Boardroom",
      capacity: "10 - 20 Orang",
      size: "30m²",
      image: "/image/meeting.webp", 
      description: "Ruang rapat eksklusif yang dirancang khusus untuk pertemuan tingkat tinggi atau presentasi bisnis skala kecil. Dilengkapi dengan meja bundar premium dan kursi ergonomis.",
      features: ["Smart TV 65 Inch", "Papan Tulis Kaca", "Mini Bar & Coffee", "High-Speed WiFi"]
    },
    {
      id: 2,
      name: "Grand Syariah Ballroom",
      capacity: "100 - 150 Orang",
      size: "200m²",
      image: "/image/Executive_room_1.webp", 
      description: "Pilihan sempurna untuk seminar, konferensi, atau acara pernikahan berskala menengah. Ballroom ini dirancang tanpa pilar untuk pandangan yang luas dan dapat diatur dalam berbagai format.",
      features: ["Proyektor Layar Lebar", "Premium Sound System", "Panggung Portabel", "Akses ke Musholla"]
    }
  ];

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-32 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Header Section */}
      <div className="bg-[#0a2e1f] pt-28 pb-32 px-4 text-center relative overflow-hidden rounded-b-[3rem] shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#c9a255]/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
            <span className="text-[#c9a255] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <FiStar /> Pertemuan & Acara
            </span>
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
          </div>
          <h1 className="font-ivy text-5xl md:text-6xl text-white leading-tight mb-6">
            Meeting & Events
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Selenggarakan acara bisnis, seminar, maupun perayaan spesial Anda. Kami menyediakan ruang yang nyaman, peralatan modern, dan layanan katering halal terbaik.
          </p>
        </div>
      </div>

      {/* 2. Nilai Jual (Selling Points) - Overlapping Header */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-gray-100 text-center">
          <div className="bg-[#F8F5F0] w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
            <FiMonitor className="text-2xl text-[#c9a255]" />
          </div>
          <h3 className="text-xl font-bold text-[#0a2e1f] mb-3">Fasilitas Modern</h3>
          <p className="text-sm text-gray-600 leading-relaxed">Dilengkapi peralatan audio visual terkini dan internet berkecepatan tinggi untuk presentasi Anda.</p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-gray-100 text-center">
          <div className="bg-[#F8F5F0] w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
            <FiCoffee className="text-2xl text-[#c9a255]" />
          </div>
          <h3 className="text-xl font-bold text-[#0a2e1f] mb-3">Katering Halal 100%</h3>
          <p className="text-sm text-gray-600 leading-relaxed">Pilihan paket prasmanan dan coffee break yang dijamin kehalalannya, disiapkan oleh Chef ahli.</p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-gray-100 text-center">
          <div className="bg-[#F8F5F0] w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
            <FiUsers className="text-2xl text-[#c9a255]" />
          </div>
          <h3 className="text-xl font-bold text-[#0a2e1f] mb-3">Layanan Profesional</h3>
          <p className="text-sm text-gray-600 leading-relaxed">Tim Banquet kami siap memastikan setiap detail acara Anda berjalan sempurna dari awal hingga akhir.</p>
        </div>
      </div>

      {/* 3. Daftar Ruang Pertemuan */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col gap-12 mb-24">
        <h2 className="font-ivy text-4xl text-[#0a2e1f] text-center mb-8">Pilihan Ruangan</h2>
        
        {meetingRooms.map((room) => (
          <div key={room.id} className="bg-white rounded-[2.5rem] p-4 flex flex-col lg:flex-row gap-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-gray-100 group">
            
            <div className="w-full lg:w-[45%] h-72 lg:h-auto rounded-[2rem] overflow-hidden relative">
              <img 
                src={room.image} 
                alt={room.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>

            <div className="w-full lg:w-[55%] flex flex-col justify-center py-4 lg:py-8 lg:pr-8">
              <h3 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-6 group-hover:text-[#c9a255] transition-colors">{room.name}</h3>
              
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-[#F8F5F0] px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold text-[#0a2e1f]">
                  <FiUsers className="text-[#c9a255]" /> Kapasitas: {room.capacity}
                </div>
                <div className="flex items-center gap-2 bg-[#F8F5F0] px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold text-[#0a2e1f]">
                  <FiMaximize className="text-[#c9a255]" /> Luas: {room.size}
                </div>
              </div>

              <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                {room.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-4">
                {room.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-[13px] text-gray-700">
                    <FiCheckCircle className="text-[#c9a255] text-lg flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* 4. CTA (Call to Action) */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-[#c9a255] rounded-[2.5rem] p-10 md:p-16 text-center text-[#0a2e1f] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-ivy text-4xl md:text-5xl mb-4">Rencanakan Acara Anda Bersama Kami</h2>
            <p className="text-[#0a2e1f]/80 text-sm md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
              Hubungi tim marketing kami untuk mendapatkan penawaran harga terbaik, paket kustom katering halal, dan jadwal ketersediaan ruangan.
            </p>
            <a href="tel:+6281234567890" className="inline-flex items-center justify-center gap-3 bg-[#0a2e1f] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#061d13] transition-colors shadow-lg text-sm tracking-wide">
              <FiPhoneCall className="text-xl text-[#c9a255]" />
              Hubungi Tim Sales
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Meeting;