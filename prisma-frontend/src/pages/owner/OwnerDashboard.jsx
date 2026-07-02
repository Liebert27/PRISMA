import React from 'react';
import { FiTrendingUp, FiUsers, FiHome, FiDollarSign } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const OwnerDashboard = () => {
  // Dummy Data untuk Grafik Pendapatan Bulanan
  const revenueData = [
    { month: 'Jan', revenue: 45000000 },
    { month: 'Feb', revenue: 52000000 },
    { month: 'Mar', revenue: 48000000 },
    { month: 'Apr', revenue: 61000000 },
    { month: 'Mei', revenue: 75000000 },
    { month: 'Jun', revenue: 30000000 }, // Bulan berjalan (Juni)
  ];

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 text-white p-3 rounded-lg shadow-xl text-sm">
          <p className="font-bold mb-1">{label} 2026</p>
          <p className="text-amber-400 font-medium">Omzet: {formatRp(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">Dashboard Eksekutif</h1>
        <p className="text-sm text-gray-500 mt-1">Ringkasan performa bisnis dan operasional hotel</p>
      </div>

      {/* --- WIDGET KPI UTAMA --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center text-xl">
              <FiDollarSign />
            </div>
            <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
          </div>
          <div>
            <h3 className="text-3xl font-black text-gray-800">{formatRp(311000000)}</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Total Omzet (YTD)</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-xl">
              <FiHome />
            </div>
            <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+5.2%</span>
          </div>
          <div>
            <h3 className="text-3xl font-black text-gray-800">78%</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Tingkat Okupansi (Bulan Ini)</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl">
              <FiUsers />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-black text-gray-800">1,245</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Total Tamu Menginap</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-xl">
              <FiTrendingUp />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-black text-gray-800">Rp 650K</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Rata-rata Harga Kamar (ADR)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* --- GRAFIK PENDAPATAN (2 Kolom) --- */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Tren Pendapatan 2026</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-500">
              <option>Tahun Ini (2026)</option>
              <option>Tahun Lalu (2025)</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- STATUS KAMAR LIVE (1 Kolom) --- */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6">Kondisi Kamar (Live)</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 font-medium">Terisi (Occupied)</span>
                <span className="font-bold text-gray-800">32 Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 font-medium">Siap (Ready)</span>
                <span className="font-bold text-gray-800">15 Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '30%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 font-medium">Dibersihkan / Maintenance</span>
                <span className="font-bold text-gray-800">4 Kamar</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-amber-400 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-100">
            <h4 className="text-sm font-bold text-amber-900 mb-1">Butuh Tindakan</h4>
            <p className="text-xs text-amber-700 mb-3">Terdapat 2 kamar yang berstatus Maintenance lebih dari 3 hari.</p>
            <button className="text-xs font-bold text-white bg-amber-500 px-3 py-1.5 rounded-lg hover:bg-amber-600 transition-colors">
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OwnerDashboard;