import React, { useState, useEffect, useCallback } from 'react';
import { FiLogIn, FiLogOut, FiCheck, FiActivity, FiUsers, FiCalendar, FiRefreshCw } from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import api from '../../api/axios'; 

const AdminDashboard = () => {
  const [userName, setUserName] = useState('Admin');
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Jadikan fungsi ini useCallback agar bisa dipanggil ulang setelah check-in/out
  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await api.get('/admin/dashboard');
      if (response.data.success) {
        setDashboardData(response.data.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data dasbor:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('user_data');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserName(user.name.split(' ')[0]);
    }
    fetchDashboardData();
  }, [fetchDashboardData]);

  // FUNGSI BARU UNTUK HANDLE CHECK-IN & CHECK-OUT
  const handleAction = async (type, guestName, rawId) => {
    const confirmMsg = type === 'Check-in' 
      ? `Konfirmasi: Proses Check-in untuk tamu ${guestName}? Kamar otomatis menjadi "Penuh".`
      : `Konfirmasi: Proses Check-out untuk tamu ${guestName}? Kamar otomatis menjadi "Kotor".`;

    if (!window.confirm(confirmMsg)) return;

    try {
      // Tembak API yang baru kita buat
      const response = await api.post(`/admin/reservations/${rawId}/action`, { action: type });
      
      if (response.data.success) {
        alert(response.data.message);
        setIsLoading(true); // Tampilkan loading sebentar
        fetchDashboardData(); // Refresh data dasbor secara live!
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || `Gagal memproses ${type}.`);
    }
  };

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

  if (isLoading && !dashboardData) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <FiRefreshCw className="text-4xl text-[#c9a255] animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Sinkronisasi data sistem...</p>
      </div>
    );
  }

  if (!dashboardData) {
    return <div className="p-8 text-rose-500 font-bold">Gagal memuat data dasbor. Periksa koneksi backend Anda.</div>;
  }

  const { kpi, charts, queues } = dashboardData;

  return (
    <>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-[#0a2e1f] tracking-tight">Ahlan wa Sahlan, {userName}!</h1>
          <p className="text-sm text-gray-500 mt-1">Pusat kendali operasional harian dan manajemen tamu hotel.</p>
        </div>
        <button onClick={() => {setIsLoading(true); fetchDashboardData();}} className="p-2 text-gray-400 hover:text-[#c9a255] transition-colors" title="Refresh Dasbor">
          <FiRefreshCw className={`text-xl ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* --- WIDGET KPI (DIATAS) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Kedatangan Hari Ini</p>
            <h3 className="text-3xl font-black text-[#0a2e1f]">{kpi.kedatangan} <span className="text-sm font-medium text-gray-400">Tamu</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#c9a255]/10 text-[#c9a255] flex items-center justify-center text-xl"><FiLogIn /></div>
        </div>
        
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Keberangkatan</p>
            <h3 className="text-3xl font-black text-[#0a2e1f]">{kpi.keberangkatan} <span className="text-sm font-medium text-gray-400">Tamu</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#0a2e1f]/10 text-[#0a2e1f] flex items-center justify-center text-xl"><FiLogOut /></div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Tamu In-House</p>
            <h3 className="text-3xl font-black text-[#0a2e1f]">{kpi.in_house} <span className="text-sm font-medium text-gray-400">Kamar</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl"><FiUsers /></div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Tingkat Hunian</p>
            <h3 className="text-3xl font-black text-[#0a2e1f]">{kpi.occupancy}<span className="text-2xl text-[#c9a255]">%</span></h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center text-xl"><FiActivity /></div>
        </div>
      </div>

      {/* --- SEKSI GRAFIK (TENGAH) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#0a2e1f] flex items-center gap-2">
              <FiCalendar className="text-[#c9a255]" /> Tren Reservasi Masuk (7 Hari)
            </h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.weekly_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMasuk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c9a255" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#c9a255" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0a2e1f', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="masuk" stroke="#c9a255" strokeWidth={3} fillOpacity={1} fill="url(#colorMasuk)" activeDot={{ r: 6, fill: '#0a2e1f', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h3 className="font-bold text-[#0a2e1f] mb-2">Live Status Kamar</h3>
          <p className="text-xs text-gray-500 mb-4">Total {kpi.total_kamar} Kamar Tersedia</p>
          <div className="flex-1 min-h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={charts.room_status} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {charts.room_status.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
              <span className="text-3xl font-black text-[#0a2e1f]">{kpi.total_kamar}</span>
              <span className="text-[10px] uppercase font-bold text-[#c9a255] tracking-wider">Kamar</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {charts.room_status.map((item, i) => (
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
          <div className="bg-gradient-to-r from-[#c9a255]/10 to-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-[#c9a255] flex items-center gap-2 text-lg"><FiLogIn className="text-[#0a2e1f]" /> Kedatangan (Check-in)</h3>
              <p className="text-xs text-gray-500 mt-1">Tamu yang dijadwalkan tiba hari ini.</p>
            </div>
            <span className="bg-[#c9a255]/20 text-[#0a2e1f] text-xs font-bold px-3 py-1 rounded-full">{queues.check_ins.length} Antrean</span>
          </div>
          <div className="p-0 flex-1">
            {queues.check_ins.length === 0 ? (
              <div className="p-8 text-center text-gray-400 font-medium text-sm">Tidak ada jadwal kedatangan hari ini.</div>
            ) : (
              queues.check_ins.map((guest, idx) => (
                <div key={idx} className="p-5 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 transition-colors group">
                  <div>
                    <p className="font-bold text-[#0a2e1f] text-base mb-0.5">{guest.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">{guest.room}</span>
                      <span>•</span>
                      <span className="text-[#c9a255] font-bold">{guest.time}</span>
                    </div>
                  </div>
                  {/* PENAMBAHAN RAW_ID SAAT TOMBOL DIKLIK */}
                  <button 
                    onClick={() => handleAction('Check-in', guest.name, guest.raw_id)}
                    className="bg-[#c9a255]/10 text-[#0a2e1f] hover:bg-[#c9a255] hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 border border-[#c9a255]/20 hover:border-[#c9a255]"
                  >
                    <FiCheck className="text-base" /> Proses
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Antrean Check-out */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-[#0a2e1f]/5 to-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-[#0a2e1f] flex items-center gap-2 text-lg"><FiLogOut className="text-[#c9a255]" /> Keberangkatan (Check-out)</h3>
              <p className="text-xs text-gray-500 mt-1">Tamu yang dijadwalkan keluar hari ini.</p>
            </div>
            <span className="bg-[#0a2e1f]/10 text-[#0a2e1f] text-xs font-bold px-3 py-1 rounded-full">{queues.check_outs.length} Antrean</span>
          </div>
          <div className="p-0 flex-1">
            {queues.check_outs.length === 0 ? (
              <div className="p-8 text-center text-gray-400 font-medium text-sm">Tidak ada jadwal keberangkatan hari ini.</div>
            ) : (
              queues.check_outs.map((guest, idx) => (
                <div key={idx} className="p-5 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 transition-colors group">
                  <div>
                    <p className="font-bold text-[#0a2e1f] text-base mb-0.5">{guest.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">{guest.room}</span>
                      <span>•</span>
                      <span className="text-rose-500 font-bold">Batas: {guest.time}</span>
                    </div>
                  </div>
                  {/* PENAMBAHAN RAW_ID SAAT TOMBOL DIKLIK */}
                  <button 
                    onClick={() => handleAction('Check-out', guest.name, guest.raw_id)}
                    className="bg-[#0a2e1f]/5 text-[#0a2e1f] hover:bg-[#0a2e1f] hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 border border-gray-200 hover:border-[#0a2e1f]"
                  >
                    <FiCheck className="text-base text-[#c9a255]" /> Proses
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </>
  );
};

export default AdminDashboard;