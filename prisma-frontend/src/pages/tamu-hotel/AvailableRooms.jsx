import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  FiCheckCircle, FiWifi, FiMonitor, FiUsers, FiMaximize, 
  FiChevronDown, FiCoffee, FiWind, FiCalendar, FiArrowRight 
} from 'react-icons/fi';
import api from '../../api/axios';

const AvailableRooms = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Parameter dari URL
  const checkInParam = searchParams.get('check_in');
  const checkOutParam = searchParams.get('check_out');
  const roomsParam = searchParams.get('rooms') || 1;

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // State untuk Filter Aktif
  const [typeFilter, setTypeFilter] = useState('');
  const [bedFilter, setBedFilter] = useState('');

  useEffect(() => {
    // Jika tidak ada parameter tanggal, kembalikan ke Home
    if (!checkInParam || !checkOutParam) {
      navigate('/');
      return;
    }

    const fetchAvailableRooms = async () => {
      try {
        setLoading(true);
        // Memanggil API dengan mengirimkan tanggal
        const response = await api.get(`/rooms?status=Tersedia&check_in_date=${checkInParam}&check_out_date=${checkOutParam}`);
        
        if (response.data && response.data.success) {
          setRooms(response.data.data);
        } else if (Array.isArray(response.data)) {
          setRooms(response.data);
        }
      } catch (error) {
        console.error("Gagal mengambil ketersediaan kamar:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAvailableRooms();
  }, [checkInParam, checkOutParam, navigate]);

  // Fungsi Logika Filter Berjalan
  const displayRooms = rooms.filter(room => {
    let matchType = true;
    let matchBed = true;

    if (typeFilter) {
      matchType = room.type === typeFilter;
    }
    if (bedFilter) {
      matchBed = room.bed_type && room.bed_type.toLowerCase().includes(bedFilter.toLowerCase());
    }

    return matchType && matchBed;
  });

  const formatRp = (angka) => {
    if (!angka) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const getImageUrl = (path) => {
    if (!path) return '/image/room.webp'; 
    if (path.startsWith('http')) return path;
    return `http://localhost:8000/storage/${path}`;
  };

  const handleSelectRoom = (roomId) => {
    navigate(`/checkout/${roomId}?check_in=${checkInParam}&check_out=${checkOutParam}&rooms=${roomsParam}`);
  };

  // Menghitung Malam
  const calculateNights = () => {
    const start = new Date(checkInParam);
    const end = new Date(checkOutParam);
    const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)); 
    return diffDays > 0 ? diffDays : 1;
  };
  const nights = calculateNights();

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter pt-24 px-4">
      
      {/* HEADER PENCARIAN (Menampilkan data yang dicari tamu) */}
      <div className="bg-[#0a2e1f] text-white py-4 px-6 rounded-2xl max-w-7xl mx-auto mb-6 flex flex-col md:flex-row justify-between items-center shadow-lg gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FiCalendar className="text-[#c9a255] text-xl" />
            <div>
              <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Check-In</p>
              <p className="text-sm font-medium">{checkInParam}</p>
            </div>
          </div>
          <FiArrowRight className="text-white/30" />
          <div className="flex items-center gap-2">
            <FiCalendar className="text-[#c9a255] text-xl" />
            <div>
              <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Check-Out</p>
              <p className="text-sm font-medium">{checkOutParam}</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/20 mx-2"></div>
          <div className="hidden md:block">
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Durasi & Unit</p>
            <p className="text-sm font-medium">{nights} Malam • {roomsParam} Kamar</p>
          </div>
        </div>
        <button onClick={() => navigate('/')} className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors">
          Ubah Pencarian
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* BANNER BEST PRICE */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row items-stretch overflow-hidden">
          <div className="bg-[#c9a255]/10 text-[#0a2e1f] p-4 flex flex-col justify-center items-center font-black text-lg leading-tight min-w-[140px] text-center border-r border-[#c9a255]/20">
            <span>BOOK</span>
            <span>AT BEST</span>
            <span>PRICE!</span>
          </div>
          
          <div className="flex-1 p-4 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-gray-600 text-sm font-medium">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#0a2e1f]/10 rounded-full p-1"><FiCheckCircle className="text-[#0a2e1f]" /></div>
              Guaranteed the Best Rate
            </div>
            <div className="flex items-center gap-2.5">
              <div className="bg-[#0a2e1f]/10 rounded-full p-1"><FiCheckCircle className="text-[#0a2e1f]" /></div>
              Syariah Compliant Service
            </div>
            <div className="flex items-center gap-2.5">
              <div className="bg-[#0a2e1f]/10 rounded-full p-1"><FiCheckCircle className="text-[#0a2e1f]" /></div>
              Intelligent Booking Begins Here
            </div>
          </div>
          
          {displayRooms.length > 0 && (
            <div className="bg-[#F8F5F0] p-4 min-w-[180px] flex flex-col justify-center items-end border-l border-gray-100">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Mulai Dari</span>
              <span className="text-[#c9a255] font-black text-xl">{formatRp(Math.min(...displayRooms.map(r => r.price)))}</span>
            </div>
          )}
        </div>

        {/* FUNGSI FILTER BAR */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 mb-8 flex flex-wrap gap-3">
          <div className="relative">
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="appearance-none bg-transparent border border-gray-300 text-gray-600 text-sm font-medium rounded-full px-5 py-2 pr-10 focus:outline-none focus:border-[#c9a255] focus:ring-1 focus:ring-[#c9a255] cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <option value="">Semua Kategori</option>
              <option value="Standard">Standard Room</option>
              <option value="Deluxe">Deluxe Room</option>
              <option value="Suite">Suite Room</option>
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          
          <div className="relative">
            <select 
              value={bedFilter}
              onChange={(e) => setBedFilter(e.target.value)}
              className="appearance-none bg-transparent border border-gray-300 text-gray-600 text-sm font-medium rounded-full px-5 py-2 pr-10 focus:outline-none focus:border-[#c9a255] focus:ring-1 focus:ring-[#c9a255] cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <option value="">Tipe Kasur</option>
              <option value="King">King Bed</option>
              <option value="Twin">Twin Bed</option>
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* ROOM GRID */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : displayRooms.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Kamar Tidak Tersedia</h3>
            <p className="text-gray-500">Mohon ubah kriteria filter atau pilih tanggal lain.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayRooms.map((room) => {
              const normalPrice = room.price * 1.1; 

              return (
                <div key={room.id} className="bg-white border border-gray-200 hover:border-[#c9a255]/50 hover:shadow-xl transition-all flex flex-col relative group overflow-hidden rounded-xl">
                  
                  <div className="w-full h-[220px] relative bg-gray-100 overflow-hidden">
                    <img src={getImageUrl(room.image)} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    <div className="absolute top-0 left-0 bg-white/90 backdrop-blur-sm px-2 py-1.5 flex gap-2 rounded-br-lg shadow-sm">
                      <FiMonitor className="text-[#0a2e1f] text-sm" title="TV" />
                      <FiWifi className="text-[#0a2e1f] text-sm" title="Free WiFi" />
                      <FiCoffee className="text-[#0a2e1f] text-sm" title="Breakfast" />
                      <FiWind className="text-[#0a2e1f] text-sm" title="AC" />
                    </div>

                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      <div className="w-8 h-1 bg-white rounded-full"></div>
                      <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                      <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-black text-[#0a2e1f] uppercase tracking-wide leading-tight pr-2">
                        {room.name}
                      </h3>
                      <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:text-[#c9a255] hover:border-[#c9a255] flex-shrink-0 transition-colors">
                        <FiChevronDown className="text-xs" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-6">
                      <span className="flex items-center gap-1.5"><FiUsers className="text-gray-400" /> max {room.capacity || 2} pax</span>
                      <span className="flex items-center gap-1.5"><FiMaximize className="text-gray-400" /> {room.size || 28} m²</span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="bg-[#c9a255]/20 text-[#c9a255] text-[10px] font-black px-1.5 py-0.5 rounded">
                          -10%
                        </span>
                        <span className="text-xs text-gray-400 line-through font-medium">
                          {formatRp(normalPrice)}
                        </span>
                      </div>
                      
                      <div className="text-2xl font-black text-[#0a2e1f] leading-none mb-1">
                        {formatRp(room.price)}
                      </div>
                      
                      <div className="text-[11px] text-gray-500 font-medium mb-4">
                        {nights} night / {room.capacity || 2} guests
                      </div>

                      <button 
                        onClick={() => handleSelectRoom(room.id)}
                        className="w-full bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold py-3.5 rounded-xl uppercase tracking-wider text-sm transition-colors shadow-lg shadow-[#0a2e1f]/20"
                      >
                        SELECT ROOM
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableRooms;