import React, { useState } from 'react';
import { FiSearch, FiFilter, FiEye, FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ReservationManagement = () => {
  // State untuk Filter dan Pencarian
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Dummy Data Reservasi (Menampilkan hasil otomatisasi sistem)
  const reservations = [
    { id: 'INV-20260616-001', guest: 'Ahmad Faisal', room: 'Junior Suite', checkIn: '16 Jun 2026', checkOut: '18 Jun 2026', total: 6400000, status: 'Menunggu Check-in', payment: 'Lunas' },
    { id: 'INV-20260616-002', guest: 'Budi Santoso', room: 'Superior Room', checkIn: '16 Jun 2026', checkOut: '17 Jun 2026', total: 650000, status: 'Dibatalkan (Auto)', payment: 'Menunggu Refund' },
    { id: 'INV-20260614-089', guest: 'Siti Nurhaliza', room: 'Deluxe Room', checkIn: '14 Jun 2026', checkOut: '17 Jun 2026', total: 2550000, status: 'In-House (Checked-in)', payment: 'Lunas' },
    { id: 'INV-20260610-112', guest: 'Rina Melati', room: 'Deluxe Room', checkIn: '20 Jun 2026', checkOut: '22 Jun 2026', total: 1700000, status: 'Rescheduled (Auto)', payment: 'Lunas' },
    { id: 'INV-20260612-045', guest: 'Hendra Wijaya', room: 'Superior Room', checkIn: '12 Jun 2026', checkOut: '14 Jun 2026', total: 1300000, status: 'Selesai (Checked-out)', payment: 'Lunas' },
    { id: 'INV-20260618-033', guest: 'Keluarga Bpk. Ilham', room: 'Junior Suite', checkIn: '18 Jun 2026', checkOut: '20 Jun 2026', total: 6400000, status: 'Menunggu Check-in', payment: 'Belum Lunas' },
  ];

  // Konfigurasi Warna Badge Status
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Menunggu Check-in': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'In-House (Checked-in)': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Selesai (Checked-out)': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Dibatalkan (Auto)': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Rescheduled (Auto)': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPaymentBadge = (payment) => {
    switch(payment) {
      case 'Lunas': return 'text-emerald-600 bg-emerald-50';
      case 'Belum Lunas': return 'text-rose-600 bg-rose-50';
      case 'Menunggu Refund': return 'text-amber-600 bg-amber-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  // Filter Data
  const filteredData = reservations.filter(res => {
    const matchSearch = res.guest.toLowerCase().includes(searchTerm.toLowerCase()) || res.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || res.status.includes(statusFilter);
    return matchSearch && matchStatus;
  });

  return (
    <div className="pb-12">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">Master Data Reservasi</h1>
          <p className="text-sm text-gray-500 mt-1">Pantau seluruh riwayat pemesanan kamar hotel (Read-Only).</p>
        </div>
      </div>

      {/* --- WIDGET PENCARIAN & FILTER --- */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Cari Nama Tamu atau ID Booking..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1 md:flex-none">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiFilter className="text-gray-400" />
            </div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-8 text-sm text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="All">Semua Status</option>
              <option value="Menunggu Check-in">Menunggu Check-in</option>
              <option value="In-House">In-House (Sedang Menginap)</option>
              <option value="Selesai">Selesai (Checked-out)</option>
              <option value="Dibatalkan">Dibatalkan</option>
              <option value="Rescheduled">Rescheduled</option>
            </select>
          </div>
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-bold">
            <FiCalendar /> Filter Tanggal
          </button>
        </div>
      </div>

      {/* --- TABEL DATA --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="px-6 py-4">ID & Tamu</th>
                <th className="px-6 py-4">Kamar</th>
                <th className="px-6 py-4">Jadwal Menginap</th>
                <th className="px-6 py-4">Status Pemesanan</th>
                <th className="px-6 py-4 text-right">Pembayaran</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y divide-gray-50">
              {filteredData.map((res, index) => (
                <tr key={index} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-800 text-sm mb-0.5">{res.guest}</div>
                    <div className="text-xs text-gray-400 font-mono">{res.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 px-2.5 py-1 rounded-md font-medium text-gray-600 text-xs">
                      {res.room}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-800 font-medium text-xs mb-0.5"><span className="text-gray-400">In:</span> {res.checkIn}</div>
                    <div className="text-gray-800 font-medium text-xs"><span className="text-gray-400">Out:</span> {res.checkOut}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${getStatusBadge(res.status)} inline-flex items-center gap-1.5`}>
                      {res.status.includes('Auto') && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70 animate-pulse"></span>}
                      {res.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="font-bold text-gray-800 mb-1">{formatRp(res.total)}</div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getPaymentBadge(res.payment)}`}>
                      {res.payment}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition-colors mx-auto inline-flex items-center justify-center"
                      title="Lihat Detail Transaksi"
                    >
                      <FiEye className="text-base" />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    Tidak ada data reservasi yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* --- PAGINATION --- */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">Menampilkan 1 hingga {filteredData.length} dari {reservations.length} data</span>
          <div className="flex items-center gap-1">
            <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-50"><FiChevronLeft /></button>
            <button className="w-8 h-8 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold flex items-center justify-center">2</button>
            <button className="w-8 h-8 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold flex items-center justify-center">3</button>
            <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50"><FiChevronRight /></button>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default ReservationManagement;