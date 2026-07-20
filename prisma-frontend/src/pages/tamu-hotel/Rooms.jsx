import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom'; 
import { FiMaximize, FiUser, FiCheck, FiArrowRight, FiStar, FiX, FiCalendar, FiAlertCircle } from 'react-icons/fi';
import api from '../../api/axios';

const Rooms = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams] = useSearchParams();
  const checkInParam = searchParams.get('check_in');
  const checkOutParam = searchParams.get('check_out');
  const roomsParam = searchParams.get('rooms') || 1;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [roomToBook, setRoomToBook] = useState(null);
  const [dateParams, setDateParams] = useState({
    checkIn: '',
    checkOut: '',
    totalRooms: 1
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        // HAPUS filter '?status=Tersedia' agar semua kamar (Katalog) ditarik dari database
        let apiUrl = '/rooms';
        if (checkInParam && checkOutParam) {
          apiUrl += `?check_in_date=${checkInParam}&check_out_date=${checkOutParam}`;
        }
        const response = await api.get(apiUrl);
        if (response.data && response.data.success) {
          setRooms(response.data.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data kamar:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, [checkInParam, checkOutParam]);

  // ==========================================
  // LOGIKA PENGELOMPOKAN KAMAR (GROUPING)
  // ==========================================
  const groupedRooms = Object.values(rooms.reduce((acc, room) => {
    // Cek apakah kamar fisik ini benar-benar tersedia
    const isAvailable = room.status === 'Tersedia' || room.status === 'Ready';

    if (!acc[room.name]) {
      acc[room.name] = { 
        ...room, 
        available_units: isAvailable ? 1 : 0, 
        available_ids: isAvailable ? [room.id] : [] 
      };
    } else {
      if (isAvailable) {
        acc[room.name].available_units += 1;
        acc[room.name].available_ids.push(room.id);
      }
    }
    return acc;
  }, {}));

  // HAPUS filter yang membuang data kamar. Kita tampilkan semuanya sebagai Katalog Brosur.
  const displayRooms = groupedRooms;

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(angka);

  const getImageUrl = (path) => {
    if (!path) return '/image/room.webp'; 
    if (path.startsWith('http')) return path;
    return `http://localhost:8000/storage/${path}`;
  };

  const defaultAmenities = ["Free High-Speed WiFi", "Breakfast for 2 Persons", "Smart TV 43 inch", "Premium Amenities", "Prayer Mat & Qibla"];

  const handleOpenModal = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; 
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRoom(null), 300); 
    document.body.style.overflow = 'auto';
  };

  const handleBookNow = (roomCategory) => {
    // Ambil ID fisik pertama dari kategori yang dipilih
    const physicalRoomId = roomCategory.available_ids[0];

    if (checkInParam && checkOutParam) {
      navigate(`/checkout/${physicalRoomId}?check_in=${checkInParam}&check_out=${checkOutParam}&rooms=${roomsParam}`);
    } else {
      setRoomToBook(physicalRoomId);
      setIsModalOpen(false);
      setIsDateModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const handleDateSubmit = (e) => {
    e.preventDefault();
    if (!dateParams.checkIn || !dateParams.checkOut) {
      alert("Mohon tentukan tanggal Check-in dan Check-out.");
      return;
    }
    setIsDateModalOpen(false);
    document.body.style.overflow = 'auto';
    navigate(`/checkout/${roomToBook}?check_in=${dateParams.checkIn}&check_out=${dateParams.checkOut}&rooms=${dateParams.totalRooms}`);
  };

  const handleCloseDateModal = () => {
    setIsDateModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Page Header */}
      <div className="bg-[#0a2e1f] pt-24 pb-24 px-4 text-center relative overflow-hidden rounded-b-[2.5rem] shadow-xl">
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

      {/* 2. Room List Section */}
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20 flex flex-col gap-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500 font-medium">Memuat daftar kamar eksklusif...</p>
          </div>
        ) : displayRooms.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 flex flex-col items-center">
            <FiAlertCircle className="text-4xl text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">Katalog kamar belum tersedia di sistem.</p>
          </div>
        ) : (
          displayRooms.map((room) => {
            // Cek apakah jumlah unit yang tersedia cukup untuk permintaan user
            const requestedRooms = parseInt(roomsParam) || 1;
            const isAvailable = room.available_units >= requestedRooms;

            return (
              <div 
                key={room.name} 
                className="bg-white rounded-[2rem] p-4 flex flex-col lg:flex-row gap-6 shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-gray-100 group"
              >
                
                {/* Bagian Gambar */}
                <div className="w-full lg:w-[40%] h-64 lg:h-[320px] rounded-[1.5rem] overflow-hidden relative">
                  <img 
                    src={getImageUrl(room.image)} 
                    alt={room.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e1f]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md text-[10px] font-bold text-[#0a2e1f] uppercase tracking-widest w-fit">
                      {room.bed_type || room.type}
                    </span>
                    
                    {/* Logika Label Sisa Kamar / Penuh */}
                    {isAvailable ? (
                      room.available_units <= 3 && (
                        <span className="bg-amber-500/90 text-white backdrop-blur-md px-3 py-1.5 rounded-full shadow-md text-[10px] font-bold uppercase tracking-widest w-fit animate-pulse">
                          Tersisa {room.available_units} Unit!
                        </span>
                      )
                    ) : (
                      <span className="bg-rose-500/90 text-white backdrop-blur-md px-3 py-1.5 rounded-full shadow-md text-[10px] font-bold uppercase tracking-widest w-fit">
                        Kamar Penuh
                      </span>
                    )}
                  </div>
                </div>

                {/* Bagian Detail Konten */}
                <div className="w-full lg:w-[60%] flex flex-col justify-center py-2 lg:py-4 lg:pr-6">
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <h2 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-2 group-hover:text-[#c9a255] transition-colors">{room.name}</h2>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                        {room.size && (
                          <div className="flex items-center gap-1.5"><FiMaximize className="text-[#c9a255]" /> {room.size}</div>
                        )}
                        {room.capacity && (
                          <div className="flex items-center gap-1.5"><FiUser className="text-[#c9a255]" /> {room.capacity}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="md:text-right bg-[#F8F5F0] md:bg-transparent p-3 md:p-0 rounded-xl md:rounded-none mt-2 md:mt-0">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Mulai Dari</div>
                      <div className="text-[#c9a255] font-bold text-2xl md:text-3xl tracking-tight">Rp {formatRp(room.price)}</div>
                      <div className="text-xs text-gray-400 mt-1">nett / malam</div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
                    {room.description || "Kamar eksklusif dengan sentuhan modern minimalis, memberikan kenyamanan maksimal untuk perjalanan bisnis maupun liburan singkat Anda."}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 mb-6">
                    {defaultAmenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-[13px] text-gray-700">
                        <div className="w-5 h-5 rounded-full bg-[#c9a255]/10 flex items-center justify-center flex-shrink-0">
                          <FiCheck className="text-[#c9a255] text-xs" />
                        </div>
                        <span className="font-medium">{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col sm:flex-row items-center gap-3 pt-5 border-t border-gray-100">
                    <button 
                      onClick={() => handleBookNow(room)}
                      disabled={!isAvailable}
                      className={`w-full sm:w-auto font-bold text-sm px-6 py-3 rounded-xl shadow-lg text-center uppercase tracking-wide transition-all ${
                        isAvailable 
                          ? "bg-[#0a2e1f] hover:bg-[#061d13] text-white shadow-[#0a2e1f]/20" 
                          : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                      }`}
                    >
                      {isAvailable ? "Pesan Sekarang" : "Penuh"}
                    </button>
                    <button 
                      onClick={() => handleOpenModal(room)}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl text-[#c9a255] font-bold text-sm text-center hover:bg-[#c9a255]/10 transition-colors flex items-center justify-center gap-2 uppercase tracking-wide group/btn"
                    >
                      Lihat Detail 
                      <FiArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 3. MODAL DETAIL KAMAR */}
      {isModalOpen && selectedRoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-[#0a2e1f]/80 backdrop-blur-sm transition-opacity" onClick={handleCloseModal}></div>
          <div className="bg-white w-full max-w-5xl max-h-[95vh] rounded-[2rem] shadow-2xl relative z-10 flex flex-col overflow-hidden animate-[slideUp_0.3s_ease-out]">
            <div className="flex justify-between items-center px-8 py-6 border-b border-gray-100 bg-white shrink-0">
              <div>
                <span className="text-[10px] font-bold text-[#c9a255] uppercase tracking-widest block mb-1">
                  Detail Akomodasi
                </span>
                <h2 className="text-2xl md:text-3xl font-ivy font-bold text-[#0a2e1f]">{selectedRoom.name}</h2>
              </div>
              <button onClick={handleCloseModal} className="w-10 h-10 rounded-full bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors flex items-center justify-center">
                <FiX className="text-xl" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-6 md:p-8 bg-[#F8F5F0]/30">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 mb-8 h-auto md:h-[400px] rounded-[1.5rem] overflow-hidden shadow-sm">
                <div className="md:col-span-8 h-64 md:h-full relative">
                  <img src={getImageUrl(selectedRoom.image)} alt={selectedRoom.name} className="w-full h-full object-cover" />
                </div>
                <div className="hidden md:grid md:col-span-4 grid-rows-2 gap-2 h-full">
                  <div className="w-full h-full relative">
                    <img src={getImageUrl(selectedRoom.image)} alt={`${selectedRoom.name} - 2`} className="w-full h-full object-cover brightness-[0.85]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="w-full h-full relative">
                      <img src={getImageUrl(selectedRoom.image)} alt={`${selectedRoom.name} - 3`} className="w-full h-full object-cover brightness-[0.70]" />
                    </div>
                    <div className="w-full h-full relative bg-[#0a2e1f] flex items-center justify-center cursor-pointer hover:bg-black transition-colors group">
                      <img src={getImageUrl(selectedRoom.image)} alt={`${selectedRoom.name} - 4`} className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay group-hover:opacity-10 transition-opacity" />
                      <span className="text-[#c9a255] relative z-10 font-bold text-[10px] uppercase tracking-widest flex flex-col items-center gap-1.5">
                        <FiMaximize className="text-lg"/>
                        Lihat Galeri
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                <div className="w-full md:w-2/3">
                  <div className="flex flex-wrap gap-3 mb-6">
                    {selectedRoom.type && (
                      <span className="px-4 py-1.5 bg-[#c9a255]/10 text-[#c9a255] rounded-full text-xs font-bold uppercase tracking-widest">
                        {selectedRoom.type}
                      </span>
                    )}
                    {selectedRoom.size && (
                      <span className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-bold flex items-center gap-1.5">
                        <FiMaximize/> {selectedRoom.size}
                      </span>
                    )}
                    {selectedRoom.capacity && (
                      <span className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-bold flex items-center gap-1.5">
                        <FiUser/> {selectedRoom.capacity}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3 font-inter">Tentang Kamar Ini</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {selectedRoom.description || "Kamar yang dirancang khusus dengan sentuhan modern minimalis, memberikan kenyamanan maksimal untuk perjalanan bisnis maupun liburan singkat Anda. Jendela besar menghadap langsung ke pemandangan kota."}
                  </p>
                  <h3 className="text-lg font-bold text-gray-800 mb-3 font-inter">Tipe Tempat Tidur</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Kamar ini dilengkapi dengan <span className="font-bold text-[#c9a255]">{selectedRoom.bed_type || 'King Bed'}</span> kualitas premium yang menjamin kualitas tidur terbaik bagi Anda.
                  </p>
                </div>
                <div className="w-full md:w-1/3">
                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit sticky top-0">
                    <h3 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">Fasilitas Utama</h3>
                    <div className="flex flex-col gap-4">
                      {defaultAmenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                          <div className="w-6 h-6 rounded-full bg-[#c9a255]/10 flex items-center justify-center flex-shrink-0">
                            <FiCheck className="text-[#c9a255] text-xs" />
                          </div>
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border-t border-gray-100 px-8 py-5 flex flex-col sm:flex-row justify-between items-center shrink-0 gap-4">
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Tarif Dasar Per Malam</div>
                <div className="text-[#c9a255] font-bold text-2xl md:text-3xl tracking-tight">Rp {formatRp(selectedRoom.price)}</div>
              </div>
              <button 
                onClick={() => handleBookNow(selectedRoom)}
                disabled={selectedRoom.available_units < (parseInt(roomsParam) || 1)}
                className={`w-full sm:w-auto font-bold px-8 py-3.5 rounded-xl text-sm uppercase tracking-wide transition-colors shadow-lg text-center ${
                  selectedRoom.available_units >= (parseInt(roomsParam) || 1)
                    ? "bg-[#0a2e1f] hover:bg-[#061d13] text-white shadow-[#0a2e1f]/20"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                }`}
              >
                {selectedRoom.available_units >= (parseInt(roomsParam) || 1) ? "Pesan Sekarang" : "Kamar Penuh"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL TANGGAL */}
      {isDateModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={handleCloseDateModal}></div>

          <div className="bg-[#0a2e1f] text-white rounded-[2.5rem] p-6 md:p-8 border border-white/20 w-full max-w-lg shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative z-10 animate-[slideUp_0.2s_ease-out]">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="flex items-center gap-1 bg-white/10 border border-white/20 text-[#c9a255] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest w-fit mb-2">
                  Tentukan Tanggal
                </span>
                <h2 className="text-2xl font-ivy font-bold tracking-tight">Kapan Anda Akan Menginap?</h2>
              </div>
              <button 
                onClick={handleCloseDateModal}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors flex items-center justify-center"
              >
                <FiX className="text-lg" />
              </button>
            </div>

            <form onSubmit={handleDateSubmit} className="flex flex-col gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group relative overflow-hidden">
                <div className="flex-1 w-full">
                  <label className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1 block">Tanggal Check-In</label>
                  <input 
                    type="date" 
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={dateParams.checkIn}
                    onChange={(e) => setDateParams({...dateParams, checkIn: e.target.value})}
                    className="bg-transparent text-white text-sm font-medium w-full focus:outline-none cursor-pointer [color-scheme:dark] relative z-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full" 
                  />
                </div>
                <FiCalendar className="text-[#c9a255] text-lg group-hover:scale-110 transition-transform relative z-0 pointer-events-none" />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group relative overflow-hidden">
                <div className="flex-1 w-full">
                  <label className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1 block">Tanggal Check-Out</label>
                  <input 
                    type="date" 
                    required
                    min={dateParams.checkIn || new Date().toISOString().split('T')[0]}
                    value={dateParams.checkOut}
                    onChange={(e) => setDateParams({...dateParams, checkOut: e.target.value})}
                    className="bg-transparent text-white text-sm font-medium w-full focus:outline-none cursor-pointer [color-scheme:dark] relative z-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full" 
                  />
                </div>
                <FiCalendar className="text-[#c9a255] text-lg group-hover:scale-110 transition-transform relative z-0 pointer-events-none" />
              </div>

              <div className="relative">
                <div 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="bg-white/5 hover:bg-white/10 transition-colors border border-white/10 rounded-2xl p-4 flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex-1">
                    <label className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1 block">Jumlah Kamar</label>
                    <div className="text-white text-sm font-medium">
                      {dateParams.totalRooms} Kamar
                    </div>
                  </div>
                  <FiUser className="text-[#c9a255] text-lg group-hover:scale-110 transition-transform" />
                </div>

                {isDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-[120]" onClick={() => setIsDropdownOpen(false)}></div>
                    <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[130] py-1">
                      {[1, 2, 3, 4, 5].map(num => (
                        <div 
                          key={num}
                          onClick={() => {
                            setDateParams({...dateParams, totalRooms: num});
                            setIsDropdownOpen(false);
                          }}
                          className={`px-5 py-3 text-sm font-bold cursor-pointer transition-colors flex items-center justify-between ${
                            dateParams.totalRooms === num ? 'bg-[#c9a255]/10 text-[#0a2e1f]' : 'text-gray-600 hover:bg-gray-50 hover:text-[#c9a255]'
                          }`}
                        >
                          {num} Kamar
                          {dateParams.totalRooms === num && <FiCheck className="text-[#c9a255]" />}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#c9a255] hover:bg-[#b5914c] text-white font-bold py-4 rounded-2xl uppercase tracking-wide text-xs transition-all shadow-[0_10px_20px_rgba(201,162,85,0.2)] active:scale-95 mt-2"
              >
                Lanjutkan ke Pemesanan
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Rooms;