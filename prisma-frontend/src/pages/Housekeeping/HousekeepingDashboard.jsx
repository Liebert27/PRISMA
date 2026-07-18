import React, { useState, useEffect } from 'react';
import { FiCheck, FiX, FiTool, FiWind, FiUser, FiClock, FiSearch, FiHash } from 'react-icons/fi';
import api from '../../api/axios';

const HousekeepingDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/rooms');
      if (response.data && response.data.success) {
        // Urutkan berdasarkan nomor kamar agar rapi (misal: 101, 102, 201)
        const sortedRooms = response.data.data.sort((a, b) => {
          return (a.room_number || '').localeCompare(b.room_number || '', undefined, { numeric: true });
        });
        setRooms(sortedRooms);
      } else if (Array.isArray(response.data)) {
        setRooms(response.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data kamar:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Konfigurasi Visual Status (Gaya Premium)
  const statusConfig = {
    'Ready': { 
      accent: 'emerald', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: <FiCheck />, label: 'Siap Huni' 
    },
    'Occupied': { 
      accent: 'blue', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: <FiUser />, label: 'Sedang Terisi' 
    },
    'Reserved': { 
      accent: 'purple', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: <FiClock />, label: 'Telah Dipesan' 
    },
    'On cleaning': { 
      accent: 'amber', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: <FiWind />, label: 'Pembersihan' 
    },
    'On maintenance': { 
      accent: 'rose', bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', icon: <FiTool />, label: 'Perbaikan' 
    }
  };

  const getNormalizedStatus = (status) => {
    if (!status) return 'Ready';
    if (['Ready', 'Tersedia'].includes(status)) return 'Ready';
    if (['On cleaning', 'Kotor'].includes(status)) return 'On cleaning';
    if (['Occupied', 'Penuh'].includes(status)) return 'Occupied';
    if (['On maintenance', 'Perbaikan'].includes(status)) return 'On maintenance';
    return status;
  };

  // Filter & Search Berdasarkan Nomor Kamar & Nama
  const filteredRooms = rooms.filter(r => {
    const normalizedStatus = getNormalizedStatus(r.status);
    const matchFilter = filter === 'All' || normalizedStatus === filter;
    
    const searchLower = searchQuery.toLowerCase();
    const matchSearch = 
      (r.room_number && r.room_number.toLowerCase().includes(searchLower)) ||
      (r.name && r.name.toLowerCase().includes(searchLower));
    
    return matchFilter && matchSearch;
  });

  const updateStatus = async (newStatus) => {
    if (!selectedRoom) return;
    setIsUpdating(true);

    const formData = new FormData();
    formData.append('_method', 'PUT');
    formData.append('status', newStatus); 
    formData.append('room_number', selectedRoom.room_number); // Data Wajib
    formData.append('name', selectedRoom.name);               // Data Wajib
    formData.append('type', selectedRoom.type);               // Data Wajib
    formData.append('price', selectedRoom.price || 0);        // Data Wajib

    try {
      const response = await api.post(`/rooms/${selectedRoom.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (response.data) {
        setRooms(rooms.map(r => r.id === selectedRoom.id ? { ...r, status: newStatus } : r));
        setSelectedRoom(null);
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal mengubah status kamar.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="pb-20 font-inter">
      
      {/* HEADER & PENCARIAN */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-[#0a2e1f] tracking-tight mb-1">Dasbor Housekeeping</h2>
          <p className="text-sm text-gray-500">Pantau dan kelola kebersihan unit kamar berdasarkan nomor ruangan.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Cari No. Kamar (Cth: 101)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#c9a255] shadow-sm transition-all font-medium"
          />
        </div>
      </div>

      {/* FILTER CHIPS */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide mb-4">
        <button 
          onClick={() => setFilter('All')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-xs uppercase tracking-widest font-bold transition-all ${filter === 'All' ? 'bg-[#0a2e1f] text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          Semua Kamar ({rooms.length})
        </button>
        <button 
          onClick={() => setFilter('On cleaning')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-xs uppercase tracking-widest font-bold transition-all flex items-center gap-2 ${filter === 'On cleaning' ? 'bg-amber-400 text-amber-900 shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          <FiWind className="text-sm" /> Perlu Dibersihkan ({rooms.filter(r => getNormalizedStatus(r.status) === 'On cleaning').length})
        </button>
        <button 
          onClick={() => setFilter('Ready')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-xs uppercase tracking-widest font-bold transition-all flex items-center gap-2 ${filter === 'Ready' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          <FiCheck className="text-sm" /> Siap Huni
        </button>
      </div>

      {/* TAMPILAN LOADING / KOSONG */}
      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-10 h-10 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-gray-200 shadow-sm mt-4">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiHash className="text-2xl text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium">Tidak ada ruangan yang sesuai dengan pencarian atau filter.</p>
        </div>
      ) : (
        /* GRID KARTU KAMAR (PLAKAT PINTU / DOOR PLAQUE DESIGN) */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-2">
          {filteredRooms.map((room) => {
            const safeStatus = getNormalizedStatus(room.status);
            const config = statusConfig[safeStatus] || { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-500', icon: <FiHash />, label: safeStatus };
            
            return (
              <div 
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 cursor-pointer active:scale-95 transition-all duration-300 hover:shadow-xl hover:border-[#c9a255]/40 flex flex-col overflow-hidden group"
              >
                {/* Bagian Atas: Indikator Status & Icon */}
                <div className={`${config.bg} px-4 py-3 flex justify-between items-center border-b ${config.border}`}>
                  <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest ${config.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full bg-current ${safeStatus === 'On cleaning' ? 'animate-bounce' : ''}`}></span>
                    {config.label}
                  </div>
                  <div className={`${config.text} opacity-50`}>{config.icon}</div>
                </div>

                {/* Bagian Tengah: Nomor Kamar Raksasa (Fokus Utama) */}
                <div className="p-6 flex flex-col items-center justify-center text-center flex-1 relative bg-gradient-to-b from-white to-gray-50/50">
                  {/* Watermark Nomor Kamar */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] text-[#0a2e1f] font-black text-8xl pointer-events-none select-none overflow-hidden">
                    {room.room_number}
                  </div>
                  
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Ruangan</span>
                  <span className="text-4xl sm:text-5xl font-black text-[#0a2e1f] tracking-tighter font-ivy relative z-10">
                    {room.room_number || '-'}
                  </span>
                </div>

                {/* Bagian Bawah: Info Tipe & Nama Kamar */}
                <div className="px-4 py-3 border-t border-gray-50 text-center bg-white">
                  <span className="block text-[10px] font-bold text-[#c9a255] uppercase tracking-widest mb-0.5 truncate">{room.type}</span>
                  <span className="block text-xs font-medium text-gray-600 truncate">{room.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL AKSI UPDATE STATUS (BENTUK BOTTOM SHEET DI MOBILE) */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity">
          <div className="absolute inset-0 bg-[#0a2e1f]/60 backdrop-blur-sm" onClick={() => !isUpdating && setSelectedRoom(null)}></div>
          
          <div className="bg-white w-full max-w-md rounded-t-[2.5rem] sm:rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 animate-[slideUp_0.2s_ease-out]">
            
            <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
              <div>
                <span className="text-[10px] font-bold text-[#c9a255] uppercase tracking-widest mb-1 block">Tindakan Housekeeping</span>
                <h3 className="text-3xl font-black text-[#0a2e1f] flex items-center gap-2 font-ivy">
                  Ruangan {selectedRoom.room_number}
                </h3>
                <p className="text-gray-500 text-xs mt-1">{selectedRoom.name} • Status Saat Ini: <span className={`font-bold ${statusConfig[getNormalizedStatus(selectedRoom.status)]?.text}`}>{statusConfig[getNormalizedStatus(selectedRoom.status)]?.label}</span></p>
              </div>
              <button onClick={() => setSelectedRoom(null)} disabled={isUpdating} className="w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-rose-50 hover:text-rose-500 rounded-full text-gray-400 transition-colors disabled:opacity-50">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="space-y-4 mb-2">
              <button 
                onClick={() => updateStatus('Tersedia')} 
                disabled={isUpdating}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border border-emerald-100 bg-emerald-50 hover:bg-emerald-100 hover:border-emerald-300 transition-all group active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-md shadow-emerald-500/20">
                  {isUpdating ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : <FiCheck />}
                </div>
                <div className="text-left flex-1">
                  <span className="block font-bold text-emerald-800 text-sm">Tandai Siap Huni (Ready)</span>
                  <span className="text-xs text-emerald-600/80 mt-0.5 block">Kamar telah dibersihkan dan siap dijual</span>
                </div>
              </button>
              
              <button 
                onClick={() => updateStatus('Kotor')} 
                disabled={isUpdating}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border border-amber-100 bg-amber-50 hover:bg-amber-100 hover:border-amber-300 transition-all group active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-full bg-amber-400 text-amber-900 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-md shadow-amber-400/20">
                  {isUpdating ? <span className="w-5 h-5 border-2 border-amber-900 border-t-transparent rounded-full animate-spin"></span> : <FiWind />}
                </div>
                <div className="text-left flex-1">
                  <span className="block font-bold text-amber-900 text-sm">Sedang Dibersihkan</span>
                  <span className="text-xs text-amber-700/80 mt-0.5 block">Tandai staf sedang membersihkan ruangan ini</span>
                </div>
              </button>

              <button 
                onClick={() => updateStatus('Perbaikan')} 
                disabled={isUpdating}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border border-rose-100 bg-rose-50 hover:bg-rose-100 hover:border-rose-300 transition-all group active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-md shadow-rose-500/20">
                  {isUpdating ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : <FiTool />}
                </div>
                <div className="text-left flex-1">
                  <span className="block font-bold text-rose-800 text-sm">Laporkan Kerusakan</span>
                  <span className="text-xs text-rose-600/80 mt-0.5 block">Kunci kamar untuk perbaikan teknis/maintenance</span>
                </div>
              </button>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default HousekeepingDashboard;