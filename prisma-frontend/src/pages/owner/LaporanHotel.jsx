import React, { useState } from 'react';
import { FiTrendingUp, FiDownload, FiCalendar, FiFilter, FiCheckCircle, FiGrid } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const LaporanHotel = () => {
  // State untuk Filter
  const [periode, setPeriode] = useState('Mei 2026');

  // Dummy Data: Laporan Harian untuk Bulan Mei 2026
  const reportData = [
    { date: '15 Mei 2026', totalBooking: 12, completed: 10, canceled: 2, revenue: 8500000 },
    { date: '14 Mei 2026', totalBooking: 18, completed: 18, canceled: 0, revenue: 14200000 },
    { date: '13 Mei 2026', totalBooking: 15, completed: 14, canceled: 1, revenue: 11500000 },
    { date: '12 Mei 2026', totalBooking: 22, completed: 20, canceled: 2, revenue: 18400000 },
    { date: '11 Mei 2026', totalBooking: 8, completed: 8, canceled: 0, revenue: 5600000 },
  ];

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  // Kalkulasi Ringkasan
  const totalOmzet = reportData.reduce((sum, item) => sum + item.revenue, 0);
  const totalReservasi = reportData.reduce((sum, item) => sum + item.totalBooking, 0);
  const totalSelesai = reportData.reduce((sum, item) => sum + item.completed, 0);

  const handleExport = () => {
    alert(`Laporan Omzet periode ${periode} berhasil diunduh dalam format PDF/Excel.`);
  };

  return (
    <div className="pb-12 font-inter">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2 mb-1">
            <FiTrendingUp className="text-amber-500" /> Laporan Omzet Hotel
          </h1>
          <p className="text-sm text-slate-500">Pantau statistik pemesanan dan ringkasan pendapatan finansial.</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/owner" className="text-amber-500 hover:text-slate-800 transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-slate-500">Laporan Hotel</li>
        </ol>
      </div>

      {/* --- FILTER & EXPORT BAR --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 p-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 w-full md:w-auto transition-colors hover:border-amber-300">
            <FiCalendar className="text-slate-400" />
            <select 
              value={periode} 
              onChange={(e) => setPeriode(e.target.value)}
              className="bg-transparent border-none text-sm font-bold text-slate-700 focus:outline-none cursor-pointer w-full appearance-none"
            >
              <option value="Juni 2026">Bulan Juni 2026</option>
              <option value="Mei 2026">Bulan Mei 2026</option>
              <option value="April 2026">Bulan April 2026</option>
              <option value="Tahun 2026">Semua (Tahun 2026)</option>
            </select>
          </div>
          <button className="bg-slate-50 border border-slate-200 text-slate-500 p-3 rounded-xl hover:bg-slate-100 hover:text-slate-700 transition-colors shadow-sm">
            <FiFilter />
          </button>
        </div>

        <button 
          onClick={handleExport}
          className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
        >
          <FiDownload className="text-lg" /> Export Laporan
        </button>
      </div>

      {/* --- RINGKASAN DATA (SUMMARY CARDS) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Card 1: Total Omzet (Dark Executive Style) */}
        <div className="bg-[#1e293b] rounded-[1.5rem] p-6 shadow-lg shadow-slate-800/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Omzet ({periode})</p>
            <h3 className="text-3xl font-black text-amber-400 tracking-tight">{formatRp(totalOmzet)}</h3>
          </div>
          <div className="absolute bottom-6 right-6 text-white/10 text-5xl z-0 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
            <FiTrendingUp />
          </div>
        </div>

        {/* Card 2: Total Reservasi */}
        <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Reservasi</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{totalReservasi} <span className="text-sm font-medium text-slate-400">Kamar</span></h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 text-2xl group-hover:bg-amber-50 group-hover:text-amber-500 transition-colors">
            <FiGrid />
          </div>
        </div>

        {/* Card 3: Reservasi Selesai */}
        <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-sm flex justify-between items-center group hover:shadow-md transition-shadow">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Selesai (Check-out)</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{totalSelesai} <span className="text-sm font-medium text-slate-400">Tamu</span></h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 text-2xl">
            <FiCheckCircle />
          </div>
        </div>

      </div>

      {/* --- TABEL LAPORAN --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Rincian Harian Laporan</h3>
        </div>
        <div className="overflow-x-auto p-0">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white text-slate-400 text-[11px] uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-5 font-bold">Tanggal</th>
                <th className="px-6 py-5 font-bold text-center">Pemesanan Masuk</th>
                <th className="px-6 py-5 font-bold text-center">Selesai</th>
                <th className="px-6 py-5 font-bold text-center">Batal / Refund</th>
                <th className="px-6 py-5 font-bold text-right">Omzet Bersih</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600 divide-y divide-slate-50">
              {reportData.map((data, index) => (
                <tr key={index} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 font-bold text-slate-700">{data.date}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg font-bold">{data.totalBooking}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-emerald-600 font-bold">{data.completed}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-bold ${data.canceled > 0 ? 'text-rose-500' : 'text-slate-300'}`}>{data.canceled}</span>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-slate-800 tracking-tight group-hover:text-amber-500 transition-colors">
                    {formatRp(data.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-[#1e293b] text-white">
              <tr>
                <td className="px-6 py-5 font-bold uppercase tracking-widest text-xs">Total Kalkulasi</td>
                <td className="px-6 py-5 text-center font-bold text-lg">{totalReservasi}</td>
                <td className="px-6 py-5 text-center font-bold text-emerald-400 text-lg">{totalSelesai}</td>
                <td className="px-6 py-5 text-center font-bold text-rose-400 text-lg">{totalReservasi - totalSelesai}</td>
                <td className="px-6 py-5 text-right font-black text-amber-400 text-2xl tracking-tight">{formatRp(totalOmzet)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LaporanHotel;