import React from 'react';
import { FiLogIn, FiLogOut, FiCheck, FiActivity, FiUsers, FiCalendar } from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const AdminDashboard = () => {
  // --- DUMMY DATA UNTUK GRAFIK ---
  const weeklyBookings = [
    { day: 'Sen', masuk: 12 },
    { day: 'Sel', masuk: 19 },
    { day: 'Rab', masuk: 15 },
    { day: 'Kam', masuk: 22 },
    { day: 'Jum', masuk: 35 },
    { day: 'Sab', masuk: 48 },
    { day: 'Min', masuk: 30 },
  ];

  const roomStatusData = [
    { name: 'Terisi (Occupied)', value: 45, color: '#3b82f6' },   // Blue
    { name: 'Siap (Ready)', value: 20, color: '#10b981' },        // Emerald
    { name: 'Dibersihkan', value: 8, color: '#f59e0b' },          // Amber
    { name: 'Perbaikan', value: 2, color: '#ef4444' },            // Red
  ];

  // --- DUMMY DATA UNTUK ANTREAN (FRONT DESK) ---
  const todayCheckIns = [
    { id: 'INV-20260616-01', name: 'Ahmad Faisal', room: '101 (Junior Suite)', time: '14:00 WIB' },
    { id: 'INV-20260616-02', name: 'Budi Santoso', room: '102 (Junior Suite)', time: '15:30 WIB' },
    { id: 'INV-20260616-03', name: 'Siti Nurhaliza', room: '205 (Deluxe)', time: '16:00 WIB' },
  ];

  const todayCheckOuts = [
    { id: 'INV-20260614-05', name: 'Rina Melati', room: '203 (Deluxe)', time: '12:00 WIB' },
    { id: 'INV-20260615-12', name: 'Hendra Wijaya', room: '305 (Superior)', time: '12:00 WIB' },
  ];

  const handleAction = (type, name) => {
    alert(`Aksi ${type} untuk tamu ${name} berhasil diproses!`);
  };

  // Custom Tooltip untuk Pie Chart
  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-100 shadow-xl rounded-xl text-sm font-medium">
          <span style={{ color: payload[0].payload.color }}>● </span>
          {payload[0].name} : <span className="font-bold text-gray-800">{payload[0].value} Kamar</span>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">Dashboard Resepsionis</h1>
        <p className="text-sm text-gray-500 mt-1">Pusat kendali operasional harian dan manajemen tamu hotel.</p>
      </div>

      {/* --- WIDGET KPI (DIATAS) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Kedatangan Hari Ini</p>
            <h3 className="text-3xl font-black text-gray-800">12 <span className="text-sm font-medium text-gray-400">Tamu</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-xl"><FiLogIn /></div>
        </div>
        
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Keberangkatan</p>
            <h3 className="text-3xl font-black text-gray-800">8 <span className="text-sm font-medium text-gray-400">Tamu</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl"><FiLogOut /></div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Tamu In-House</p>
            <h3 className="text-3xl font-black text-gray-800">45 <span className="text-sm font-medium text-gray-400">Kamar</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-xl"><FiUsers /></div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Tingkat Hunian</p>
            <h3 className="text-3xl font-black text-[#0a2e1f]">60<span className="text-2xl">%</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-gray-100 text-[#0a2e1f] flex items-center justify-center text-xl"><FiActivity /></div>
        </div>
      </div>

      {/* --- SEKSI GRAFIK (TENGAH) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Grafik Tren Reservasi (2 Kolom) */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <FiCalendar className="text-blue-500" /> Tren Reservasi Masuk (7 Hari)
            </h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyBookings} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMasuk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="masuk" name="Booking Baru" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorMasuk)" activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik Donut Status Kamar (1 Kolom) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h3 className="font-bold text-gray-800 mb-2">Live Status Kamar</h3>
          <p className="text-xs text-gray-500 mb-4">Total 75 Kamar Tersedia</p>
          
          <div className="flex-1 min-h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roomStatusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {roomStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Teks di tengah Donut Chart */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
              <span className="text-3xl font-black text-gray-800">75</span>
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Kamar</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {roomStatusData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full block" style={{ backgroundColor: item.color }}></span>
                <span className="text-gray-600 truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- SEKSI OPERASIONAL FRONT DESK (BAWAH) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Antrean Check-in */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-blue-50 to-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-blue-800 flex items-center gap-2 text-lg"><FiLogIn /> Kedatangan (Check-in)</h3>
              <p className="text-xs text-gray-500 mt-1">Tamu yang dijadwalkan tiba hari ini.</p>
            </div>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">{todayCheckIns.length} Antrean</span>
          </div>
          <div className="p-0 flex-1">
            {todayCheckIns.map((guest, idx) => (
              <div key={idx} className="p-5 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 transition-colors group">
                <div>
                  <p className="font-bold text-gray-800 text-base mb-0.5">{guest.name}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">{guest.room}</span>
                    <span>•</span>
                    <span className="text-blue-600 font-medium">{guest.time}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleAction('Check-in', guest.name)}
                  className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 border border-blue-100 hover:border-blue-600"
                >
                  <FiCheck className="text-base" /> Proses
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Antrean Check-out */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-emerald-50 to-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-emerald-800 flex items-center gap-2 text-lg"><FiLogOut /> Keberangkatan (Check-out)</h3>
              <p className="text-xs text-gray-500 mt-1">Tamu yang dijadwalkan keluar hari ini.</p>
            </div>
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">{todayCheckOuts.length} Antrean</span>
          </div>
          <div className="p-0 flex-1">
            {todayCheckOuts.map((guest, idx) => (
              <div key={idx} className="p-5 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 transition-colors group">
                <div>
                  <p className="font-bold text-gray-800 text-base mb-0.5">{guest.name}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">{guest.room}</span>
                    <span>•</span>
                    <span className="text-rose-500 font-medium">Batas: {guest.time}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleAction('Check-out', guest.name)}
                  className="bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 border border-emerald-100 hover:border-emerald-600"
                >
                  <FiCheck className="text-base" /> Proses
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default AdminDashboard;