import React, { useState, useEffect } from 'react';
import { FiTrendingUp, FiUsers, FiHome, FiDollarSign } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

const OwnerDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);

  // State untuk menyimpan data yang sudah diolah dari Backend
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({
    totalOmzet: 0,
    occupancyRate: 0,
    totalGuests: 0,
    adr: 0,
  });
  const [roomStatus, setRoomStatus] = useState({
    occupied: 0,
    ready: 0,
    maintenance: 0,
    total: 0
  });

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      // Dapatkan tahun saat ini secara otomatis (contoh: 2026)
      const currentYear = new Date().getFullYear();
      
      // 1. Jalankan dua request API secara bersamaan
      // FIX: Gunakan parameter start_date dan end_date agar backend mengerti kita meminta data setahun penuh
      const [roomsRes, omzetRes] = await Promise.all([
        api.get('/rooms'),
        api.get(`/reports/omzet?start_date=${currentYear}-01-01&end_date=${currentYear}-12-31`)
      ]);

      // --- OLAH DATA KAMAR (Status Live) ---
      const roomsData = roomsRes.data?.data || roomsRes.data || [];
      const totalRooms = roomsData.length || 1; // Cegah pembagian dengan 0
      
      let occupied = 0, ready = 0, maintenance = 0;
      roomsData.forEach(room => {
        const status = room.status?.toLowerCase() || '';
        if (['occupied', 'penuh', 'terisi', 'checked_in'].includes(status)) occupied++;
        else if (['on maintenance', 'perbaikan', 'on cleaning', 'kotor'].includes(status)) maintenance++;
        else ready++; // Default / Ready
      });

      setRoomStatus({ occupied, ready, maintenance, total: totalRooms });

      // --- OLAH DATA OMZET & GRAFIK ---
      const omzetData = omzetRes.data?.data || [];
      
      let totalOmzet = 0;
      let totalGuests = 0;
      let totalRoomsSold = 0;
      const monthlyRevenue = {
        'Jan': 0, 'Feb': 0, 'Mar': 0, 'Apr': 0, 'Mei': 0, 'Jun': 0,
        'Jul': 0, 'Ags': 0, 'Sep': 0, 'Okt': 0, 'Nov': 0, 'Des': 0
      };

      omzetData.forEach(item => {
        totalOmzet += Number(item.revenue) || 0;
        totalGuests += Number(item.completed) || 0; 
        totalRoomsSold += Number(item.completed) || 0;

        // FIX: Ekstrak bulan dari format "YYYY-MM-DD" (contoh: 2026-07-21)
        if (item.date) {
          const dateObj = new Date(item.date);
          const monthIndex = dateObj.getMonth(); // 0 = Jan, 1 = Feb, dst.
          const monthKeys = Object.keys(monthlyRevenue);
          const monthKey = monthKeys[monthIndex];
          
          if (monthlyRevenue[monthKey] !== undefined) {
            monthlyRevenue[monthKey] += Number(item.revenue) || 0;
          }
        }
      });

      // Konversi object bulanan ke array untuk Recharts
      const formattedChartData = Object.keys(monthlyRevenue).map(key => ({
        month: key,
        revenue: monthlyRevenue[key]
      }));

      setChartData(formattedChartData);

      // --- KALKULASI METRIK UTAMA ---
      const occupancyRate = Math.round((occupied / totalRooms) * 100);
      const adr = totalRoomsSold > 0 ? (totalOmzet / totalRoomsSold) : 0; // Average Daily Rate

      setMetrics({
        totalOmzet,
        occupancyRate,
        totalGuests,
        adr
      });

    } catch (error) {
      console.error("Gagal mengambil data dashboard:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 text-white p-3 rounded-lg shadow-xl text-sm border border-gray-700">
          <p className="font-bold mb-1 text-gray-300">{label} {new Date().getFullYear()}</p>
          <p className="text-amber-400 font-bold">Omzet: {formatRp(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  // FIX: Memperbaiki format label Sumbu Y agar rapi (Contoh: 450K, 1.5M)
  const formatYAxis = (value) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value;
  };

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-bold">Sinkronisasi data hotel...</p>
      </div>
    );
  }

  return (
    <div className="animate-[fadeIn_0.3s_ease-out] font-inter pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight font-ivy">Dashboard Eksekutif</h1>
        <p className="text-sm text-gray-500 mt-1">Ringkasan performa bisnis dan operasional hotel secara aktual.</p>
      </div>

      {/* --- WIDGET KPI UTAMA --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center text-xl">
              <FiDollarSign />
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase tracking-wider">Aktual</span>
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight">{formatRp(metrics.totalOmzet)}</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">Total Omzet (YTD)</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-xl">
              <FiHome />
            </div>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md uppercase tracking-wider">Kapasitas</span>
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight">{metrics.occupancyRate}%</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">Tingkat Okupansi (Live)</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl">
              <FiUsers />
            </div>
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight">{metrics.totalGuests}</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">Total Reservasi Tuntas</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-xl">
              <FiTrendingUp />
            </div>
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight">{formatRp(metrics.adr)}</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">Rata-rata Tarif (ADR)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* --- GRAFIK PENDAPATAN (2 Kolom) --- */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Tren Pendapatan {new Date().getFullYear()}</h3>
            <select className="text-xs font-bold border border-gray-200 text-gray-500 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 bg-gray-50 cursor-pointer">
              <option>Tahun Ini ({new Date().getFullYear()})</option>
            </select>
          </div>
          <div className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 'bold'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 'bold'}} tickFormatter={formatYAxis} width={50} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8f5f0'}} />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={45} activeBar={{ fill: '#d97706' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- STATUS KAMAR LIVE (1 Kolom) --- */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h3 className="font-bold text-gray-800 mb-6">Kondisi Kamar (Live)</h3>
          
          <div className="space-y-5 flex-1">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">Terisi (Occupied)</span>
                <span className="font-black text-gray-800">{roomStatus.occupied} Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${(roomStatus.occupied / roomStatus.total) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">Siap (Ready)</span>
                <span className="font-black text-gray-800">{roomStatus.ready} Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${(roomStatus.ready / roomStatus.total) * 100}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">Maintenance</span>
                <span className="font-black text-gray-800">{roomStatus.maintenance} Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-amber-400 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${(roomStatus.maintenance / roomStatus.total) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50/80 rounded-xl border border-amber-100/50">
            <h4 className="text-[11px] font-bold text-amber-900 mb-1 uppercase tracking-widest">Catatan Sistem</h4>
            <p className="text-sm font-medium text-amber-800/80 mb-3 leading-snug">Metrik tingkat okupansi di atas dihitung berdasarkan ketersediaan {roomStatus.total} unit kamar fisik hotel saat ini.</p>
            <Link to="/owner/laporan" className="inline-block text-xs font-bold text-white bg-amber-500 px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors shadow-md shadow-amber-500/20">
              Lihat Detail Laporan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;