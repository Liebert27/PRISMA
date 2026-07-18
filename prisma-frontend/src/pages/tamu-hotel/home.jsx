import React, { useState, useEffect } from 'react';
import { 
  FiCalendar, FiUser, FiArrowUpRight, FiStar, FiMapPin, 
  FiCheck, FiCoffee, FiHeart, FiMonitor, FiArrowRight 
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

// --- Komponen Kustom untuk Animasi Angka Berjalan (Count Up) ---
const AnimatedNumber = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const current = Math.min(Math.floor((progress / duration) * end), end);
      setCount(current);
      if (progress < duration) {
        window.requestAnimationFrame(animate);
      } else {
        setCount(end); 
      }
    };
    window.requestAnimationFrame(animate);
  }, [end, duration]);

  return <>{count}{suffix}</>;
};
// ----------------------------------------------------------------

const Home = () => {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useState({
    checkIn: '',
    checkOut: '',
    totalRooms: 1 // Ubah ke integer agar lebih mudah dikelola
  });

  // State khusus untuk membuka/tutup dropdown kustom
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleInputChange = (e) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchParams.checkIn || !searchParams.checkOut) {
      alert("Mohon isi tanggal Check-in dan Check-out terlebih dahulu.");
      return;
    }
  navigate(`/search-rooms?check_in=${searchParams.checkIn}&check_out=${searchParams.checkOut}&rooms=${searchParams.totalRooms}`);
  };

  return (
    <div className="bg-[#F8F5F0] min-h-screen font-inter selection:bg-[#c9a255] selection:text-white relative">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[80vh] w-full px-4 pt-4 pb-4">
        
        {/* KOTAK GAMBAR (Dengan overflow-hidden agar sudutnya melengkung) */}
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative shadow-2xl">
          <img 
            src="/image/Executive_room_1.webp" 
            alt="Baaraka Syariah Luxury" 
            className="absolute inset-0 w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f]/90 via-[#0a2e1f]/40 to-transparent"></div>

          <div className="absolute bottom-32 left-8 md:left-12 z-10 max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                <FiStar className="text-[#c9a255]" /> Member Area
              </span>
            </div>
            <h1 className="font-ivy text-5xl md:text-6xl lg:text-[4.5rem] text-white leading-[1.1] mb-6">
              Redefining <br /> 
              <span className="text-[#c9a255] italic">Tranquility</span> & Grace.
            </h1>
          </div>
        </div>

        {/* FORM PENCARIAN (Dipindah ke luar kotak gambar agar dropdown bebas hambatan) */}
        <form 
          onSubmit={handleSearch}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-[95%] max-w-5xl bg-white/10 backdrop-blur-2xl border border-white/20 p-3 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-3 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] z-30"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 w-full">
            
            {/* Check-in */}
            <div className="bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-2xl p-3 flex items-center justify-between group relative overflow-hidden">
              <div className="flex-1 w-full">
                <label className="text-white/60 text-[11px] font-bold uppercase tracking-widest mb-1 block">Check-in</label>
                <input 
                  type="date" 
                  name="checkIn"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={searchParams.checkIn}
                  onChange={handleInputChange}
                  className="bg-transparent text-white text-sm font-medium w-full focus:outline-none cursor-pointer [color-scheme:dark] relative z-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
                />
              </div>
              <FiCalendar className="text-[#c9a255] text-lg flex-shrink-0 group-hover:scale-110 transition-transform relative z-0 pointer-events-none" />
            </div>

            {/* Check-out */}
            <div className="bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-2xl p-3 flex items-center justify-between group relative overflow-hidden">
              <div className="flex-1 w-full">
                <label className="text-white/60 text-[11px] font-bold uppercase tracking-widest mb-1 block">Check-out</label>
                <input 
                  type="date" 
                  name="checkOut"
                  required
                  min={searchParams.checkIn || new Date().toISOString().split('T')[0]}
                  value={searchParams.checkOut}
                  onChange={handleInputChange}
                  className="bg-transparent text-white text-sm font-medium w-full focus:outline-none cursor-pointer [color-scheme:dark] relative z-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
                />
              </div>
              <FiCalendar className="text-[#c9a255] text-lg flex-shrink-0 group-hover:scale-110 transition-transform relative z-0 pointer-events-none" />
            </div>

            {/* Guests / Rooms (CUSTOM DROPDOWN) */}
            <div className="relative">
              <div 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-2xl p-3 flex items-center justify-between group cursor-pointer h-full"
              >
                <div className="flex-1 w-full">
                  <label className="text-white/60 text-[11px] font-bold uppercase tracking-widest mb-1 block cursor-pointer">Total Kamar</label>
                  <div className="text-white text-sm font-medium w-full">
                    {searchParams.totalRooms} Kamar
                  </div>
                </div>
                <FiUser className="text-[#c9a255] text-lg flex-shrink-0 group-hover:scale-110 transition-transform" />
              </div>

              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>
                  <div className="absolute top-full left-0 mt-3 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-[slideUp_0.15s_ease-out] py-2">
                    {[1, 2, 3, 4, 5].map(num => (
                      <div 
                        key={num}
                        onClick={() => {
                          setSearchParams({...searchParams, totalRooms: num});
                          setIsDropdownOpen(false);
                        }}
                        className={`px-5 py-3 text-sm font-bold cursor-pointer transition-colors flex items-center justify-between ${
                          searchParams.totalRooms === num 
                            ? 'bg-[#c9a255]/10 text-[#0a2e1f]' 
                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#c9a255]'
                        }`}
                      >
                        {num} Kamar
                        {searchParams.totalRooms === num && <FiCheck className="text-[#c9a255] text-base" />}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

          </div>
          
          <button type="submit" className="w-full md:w-auto h-[60px] bg-[#c9a255] hover:bg-[#b5914c] text-white px-8 rounded-2xl font-bold uppercase tracking-wide text-sm transition-all shadow-[0_0_20px_rgba(201,162,85,0.4)] whitespace-nowrap flex items-center justify-center gap-2 flex-shrink-0">
            FIND ROOM <FiArrowUpRight className="text-lg" />
          </button>
        </form>
      </div>

      {/* 2. BENTO GRID SECTION */}
      <div className="max-w-7xl mx-auto px-4 mt-16 mb-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <h2 className="font-ivy text-4xl md:text-5xl text-[#0a2e1f] leading-tight max-w-2xl">
            Baaraka Syariah Hotel is a family and syariah hotel, offering exceptional hospitality.
          </h2>
          <p className="text-gray-600 max-w-sm text-sm leading-relaxed border-l-2 border-[#c9a255] pl-4">
            Kami memastikan pengalaman yang berkesan bagi setiap tamu melalui pelayanan prima yang berpegang teguh pada nilai-nilai syariah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[500px]">
          <div className="md:col-span-2 md:row-span-2 rounded-[2rem] overflow-hidden relative group">
            <img src="/image/GRAND_DELUXE_01.jpg" alt="Interior" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f]/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <span className="bg-[#c9a255] text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-wider shadow-md mb-2 inline-block">
                Featured Room
              </span>
              <h3 className="font-ivy text-2xl text-white mb-2">Junior Suite</h3>
              <p className="text-white/80 text-sm max-w-md leading-relaxed">
                The Junior Suite provides generous space with 42m² per room, totaling 6 rooms. It boasts three unique themes: Aesthetic White, Luxury Colonial, and European Classic.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 bg-white rounded-[2rem] p-6 border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow">
            <div className="bg-[#F8F5F0] w-12 h-12 rounded-full flex items-center justify-center mb-3">
              <FiMapPin className="text-[#0a2e1f] text-xl" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-[#0a2e1f] mb-1 font-ivy">10 Minutes</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">From Sultan Syarif Qasim Airport, perfectly situated for your business or family transit.</p>
              <Link to="/facilities" className="inline-flex items-center gap-2 text-[#c9a255] font-bold text-sm uppercase tracking-widest hover:text-[#0a2e1f] transition-colors">
                Explore Location <FiArrowUpRight />
              </Link>
            </div>
          </div>

          {/* Kotak Animasi: Person Capacity */}
          <div className="bg-[#0a2e1f] rounded-[2rem] p-6 flex flex-col justify-center text-white relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
            <span className="text-4xl font-ivy text-[#c9a255] mb-1">
              <AnimatedNumber end={150} duration={2500} />
            </span>
            <span className="text-[11px] font-medium tracking-widest uppercase text-white/80">Person Capacity</span>
          </div>
          
          {/* Kotak Animasi: Rooms & Facilities */}
          <div className="bg-[#c9a255] rounded-[2rem] p-6 flex flex-col justify-center text-white relative overflow-hidden group">
            <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/10 rounded-full blur-2xl group-hover:bg-black/20 transition-colors"></div>
            <span className="text-4xl font-ivy text-[#0a2e1f] mb-1">
              <AnimatedNumber end={50} duration={2000} suffix="+" />
            </span>
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#0a2e1f]/80">Rooms & Facilities</span>
          </div>
        </div>
      </div>

      {/* 3. SHOWCASE ROOMS SECTION */}
      <div className="bg-[#0a2e1f] py-16 rounded-[3rem] mx-4 md:mx-8 mb-20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a255]/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-[#c9a255] text-xs font-bold uppercase tracking-widest mb-2 block">Accommodations</span>
              <h2 className="font-ivy text-3xl md:text-4xl text-white">Restful Retreats</h2>
            </div>
            <Link to="/rooms" className="inline-flex items-center gap-2 text-white border border-white/20 px-5 py-2.5 rounded-full hover:bg-white hover:text-[#0a2e1f] transition-all text-sm font-medium">
              View All Rooms <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-[1.5rem] p-4 flex flex-col lg:flex-row gap-5 hover:bg-white/10 transition-colors group">
              <div className="w-full lg:w-1/2 h-48 rounded-2xl overflow-hidden relative">
                <img src="/image/room.webp" alt="Superior Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col justify-center py-2 pr-2">
                <h3 className="font-ivy text-2xl text-white mb-1">Superior Room</h3>
                <div className="text-[#c9a255] font-bold text-lg mb-3">Rp 650.000 <span className="text-xs text-white/50 font-normal">/ malam</span></div>
                <ul className="space-y-1.5 mb-4">
                  {['Smart TV 43 Inch', 'City View Window', 'Breakfast for 2'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                      <FiCheck className="text-[#c9a255]" /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/rooms/1" className="inline-flex items-center gap-1 text-white font-bold text-sm hover:text-[#c9a255] transition-colors mt-auto">
                  Discover More <FiArrowUpRight />
                </Link>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[1.5rem] p-4 flex flex-col lg:flex-row gap-5 hover:bg-white/10 transition-colors group">
              <div className="w-full lg:w-1/2 h-48 rounded-2xl overflow-hidden relative">
                <img src="/image/GRAND_DELUXE_01.jpg" alt="Deluxe Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col justify-center py-2 pr-2">
                <h3 className="font-ivy text-2xl text-white mb-1">Deluxe Room</h3>
                <div className="text-[#c9a255] font-bold text-lg mb-3">Rp 850.000 <span className="text-xs text-white/50 font-normal">/ malam</span></div>
                <ul className="space-y-1.5 mb-4">
                  {['Spacious 32m² Area', 'Mini Refrigerator', 'Premium Amenities'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                      <FiCheck className="text-[#c9a255]" /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/rooms/2" className="inline-flex items-center gap-1 text-white font-bold text-sm hover:text-[#c9a255] transition-colors mt-auto">
                  Discover More <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. PREMIUM FACILITIES HIGHLIGHT */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="text-center mb-12">
          <span className="text-[#c9a255] text-xs font-bold uppercase tracking-widest mb-2 block">Hotel Amenities</span>
          <h2 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f]">Curated For Your Comfort</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-[1.5rem] shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
            <div className="bg-[#F8F5F0] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <FiCoffee className="text-[#c9a255] text-xl" />
            </div>
            <h3 className="text-lg font-bold text-[#0a2e1f] mb-2">Restoran Halal</h3>
            <p className="text-sm text-gray-600 leading-relaxed">Sajian Nusantara dan internasional yang dijamin 100% kehalalannya, disiapkan oleh koki berpengalaman.</p>
          </div>
          
          <div className="bg-white p-6 rounded-[1.5rem] shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
            <div className="bg-[#F8F5F0] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <FiHeart className="text-[#c9a255] text-xl" />
            </div>
            <h3 className="text-lg font-bold text-[#0a2e1f] mb-2">Musholla Eksklusif</h3>
            <p className="text-sm text-gray-600 leading-relaxed">Fasilitas ibadah yang luas, bersih, dan harum dengan tempat wudhu terpisah untuk kenyamanan ibadah Anda.</p>
          </div>

          <div className="bg-white p-6 rounded-[1.5rem] shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
            <div className="bg-[#F8F5F0] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <FiMonitor className="text-[#c9a255] text-xl" />
            </div>
            <h3 className="text-lg font-bold text-[#0a2e1f] mb-2">Meeting Rooms</h3>
            <p className="text-sm text-gray-600 leading-relaxed">Ruang pertemuan modern yang dilengkapi proyektor dan sound system untuk kebutuhan bisnis Anda.</p>
          </div>
        </div>
      </div>

      {/* 5. SYARIAH COMMITMENT / CTA */}
      <div className="max-w-5xl mx-auto px-4 mb-16">
        <div className="bg-[#c9a255] rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-4">
              Pengalaman Menginap yang Penuh Berkah.
            </h2>
            <p className="text-[#0a2e1f]/80 text-sm mb-8 max-w-2xl mx-auto leading-relaxed">
              Sebagai hotel bersyariah, kami mengedepankan etika, kenyamanan keluarga, dan keamanan transaksi tanpa riba. Temukan kedamaian di setiap sudut Baaraka Hotel.
            </p>
            <Link to="/rooms" className="inline-block bg-[#0a2e1f] text-white px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide hover:bg-[#061d13] transition-colors shadow-lg">
              PESAN KAMAR SEKARANG
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;