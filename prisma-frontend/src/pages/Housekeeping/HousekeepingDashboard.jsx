import React, { useState } from 'react';
import { FiCheck, FiX, FiTool, FiWind, FiUser, FiClock, FiSearch } from 'react-icons/fi';

const HousekeepingDashboard = () => {
  // Dummy Data Kamar
  const [rooms, setRooms] = useState([
    { id: 1, code: '101', type: 'Suite', status: 'On cleaning' },
    { id: 2, code: '102', type: 'Suite', status: 'Ready' },
    { id: 3, code: '103', type: 'Deluxe', status: 'Occupied' },
    { id: 4, code: '201', type: 'Deluxe', status: 'Reserved' },
    { id: 5, code: '202', type: 'Standard', status: 'On maintenance' },
    { id: 6, code: '203', type: 'Standard', status: 'Ready' },
    { id: 7, code: '204', type: 'Standard', status: 'Ready' },
    { id: 8, code: '301', type: 'Suite', status: 'On cleaning' },
  ]);

  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Konfigurasi Visual Status yang Diperkaya
  const statusConfig = {
    'Ready': { 
      borderColor: 'bg-emerald-500', textColor: 'text-emerald-600', lightBg: 'bg-emerald-50', dot: 'bg-emerald-500', gradient: 'from-emerald-50/50 to-white', icon: <FiCheck />, label: 'Ready' 
    },
    'Occupied': { 
      borderColor: 'bg-blue-500', textColor: 'text-blue-600', lightBg: 'bg-blue-50', dot: 'bg-blue-500', gradient: 'from-blue-50/50 to-white', icon: <FiUser />, label: 'Terisi' 
    },
    'Reserved': { 
      borderColor: 'bg-purple-500', textColor: 'text-purple-600', lightBg: 'bg-purple-50', dot: 'bg-purple-500', gradient: 'from-purple-50/50 to-white', icon: <FiClock />, label: 'Dipesan' 
    },
    'On cleaning': { 
      borderColor: 'bg-amber-400', textColor: 'text-amber-600', lightBg: 'bg-amber-50', dot: 'bg-amber-400', gradient: 'from-amber-50/50 to-white', icon: <FiWind />, label: 'Pembersihan' 
    },
    'On maintenance': { 
      borderColor: 'bg-rose-500', textColor: 'text-rose-600', lightBg: 'bg-rose-50', dot: 'bg-rose-500', gradient: 'from-rose-50/50 to-white', icon: <FiTool />, label: 'Perbaikan' 
    },
  };

  // Logika Filter & Pencarian
  const filteredRooms = rooms.filter(r => {
    const matchFilter = filter === 'All' || r.status === filter;
    const matchSearch = r.code.includes(searchQuery);
    return matchFilter && matchSearch;
  });

  const updateStatus = (newStatus) => {
    setRooms(rooms.map(r => r.id === selectedRoom.id ? { ...r, status: newStatus } : r));
    setSelectedRoom(null);
  };

  return (
    <div className="pb-20 font-inter">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[#0a2e1f] font-ivy tracking-tight mb-1">Status Kamar</h2>
          <span className="text-xs font-medium text-gray-500 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-gray-100">
            Total: {filteredRooms.length} Kamar
          </span>
        </div>
        
        {/* Fitur Pencarian Ditambahkan */}
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Cari No. Kamar..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] shadow-sm transition-all"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-2">
        <button 
          onClick={() => setFilter('All')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-bold transition-all ${filter === 'All' ? 'bg-[#0a2e1f] text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          Semua Kamar
        </button>
        <button 
          onClick={() => setFilter('On cleaning')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-bold transition-all flex items-center gap-2 ${filter === 'On cleaning' ? 'bg-amber-400 text-amber-900 shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          <FiWind /> Perlu Dibersihkan ({rooms.filter(r => r.status === 'On cleaning').length})
        </button>
        <button 
          onClick={() => setFilter('Ready')}
          className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-bold transition-all flex items-center gap-2 ${filter === 'Ready' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
        >
          <FiCheck /> Siap (Ready)
        </button>
      </div>

      {/* Grid Kartu Kamar (Desain Menarik & Modern) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-2">
        {filteredRooms.map((room) => {
          const config = statusConfig[room.status];
          return (
            <div 
              key={room.id}
              onClick={() => setSelectedRoom(room)}
              className={`bg-gradient-to-br ${config.gradient} rounded-[1.5rem] p-5 flex flex-col justify-between shadow-sm border border-gray-100 cursor-pointer active:scale-95 transition-all duration-300 hover:shadow-xl relative overflow-hidden group h-[140px] z-0`}
            >
              {/* Pita Samping (Side Ribbon) */}
              <div className={`absolute top-0 left-0 w-1.5 h-full ${config.borderColor} opacity-90`}></div>

              {/* Watermark Icon Besar di Latar Belakang */}
              <div className={`absolute -bottom-4 -right-3 text-7xl ${config.textColor} opacity-[0.06] transform -rotate-12 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 pointer-events-none`}>
                {config.icon}
              </div>

              {/* Header Kartu */}
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{room.type}</span>
                  <span className="text-3xl font-black text-[#0a2e1f] tracking-tighter leading-none font-mono">{room.code}</span>
                </div>
                <div className={`w-8 h-8 rounded-full bg-white border border-gray-100 ${config.textColor} flex items-center justify-center text-lg shadow-sm group-hover:bg-transparent transition-colors`}>
                  {config.icon}
                </div>
              </div>

              {/* Badge Status Glassmorphism */}
              <div className="relative z-10 mt-auto pt-2">
                <div className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-md border border-white/50 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)]">
                  <span className={`w-2 h-2 rounded-full ${config.dot} ${room.status === 'On cleaning' ? 'animate-bounce' : 'animate-pulse'}`}></span>
                  {config.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Sheet / Modal Interaksi (Tetap Sama) */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-gray-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-md rounded-t-[2.5rem] sm:rounded-3xl p-6 md:p-8 shadow-2xl animate-[slideUp_0.2s_ease-out]">
            
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-3xl font-black text-[#0a2e1f] flex items-center gap-2 font-ivy">
                  Kamar {selectedRoom.code}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{selectedRoom.type} • Status: <span className={`font-bold ${statusConfig[selectedRoom.status].textColor}`}>{statusConfig[selectedRoom.status].label}</span></p>
              </div>
              <button onClick={() => setSelectedRoom(null)} className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <FiX className="text-lg" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <button onClick={() => updateStatus('Ready')} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-emerald-100 bg-emerald-50 hover:bg-emerald-100 transition-colors group active:scale-[0.98]">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm"><FiCheck /></div>
                <div className="text-left">
                  <span className="block font-bold text-emerald-800 text-sm">Tandai Siap (Ready)</span>
                  <span className="text-xs text-emerald-600 mt-0.5 block">Kamar sudah dibersihkan dan siap dihuni</span>
                </div>
              </button>
              
              <button onClick={() => updateStatus('On cleaning')} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-amber-100 bg-amber-50 hover:bg-amber-100 transition-colors group active:scale-[0.98]">
                <div className="w-12 h-12 rounded-full bg-amber-400 text-amber-900 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm"><FiWind /></div>
                <div className="text-left">
                  <span className="block font-bold text-amber-900 text-sm">Sedang Dibersihkan</span>
                  <span className="text-xs text-amber-700 mt-0.5 block">Staf sedang membersihkan ruangan ini</span>
                </div>
              </button>

              <button onClick={() => updateStatus('On maintenance')} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-rose-100 bg-rose-50 hover:bg-rose-100 transition-colors group active:scale-[0.98]">
                <div className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm"><FiTool /></div>
                <div className="text-left">
                  <span className="block font-bold text-rose-800 text-sm">Laporkan Kerusakan</span>
                  <span className="text-xs text-rose-600 mt-0.5 block">Perlu perbaikan teknis (AC, Pipa, dll)</span>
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