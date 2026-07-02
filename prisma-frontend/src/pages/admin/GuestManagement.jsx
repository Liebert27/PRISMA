import React, { useState } from 'react';
import { FiSearch, FiUserPlus, FiEdit2, FiTrash2, FiFileText } from 'react-icons/fi';

const GuestManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy Data Tamu Lengkap dengan Riwayat
  const [guests, setGuests] = useState([
    { id: 'GST-001', name: 'Ahmad Faisal', email: 'faisal.ahmad@gmail.com', phone: '081234567890', identity: '147102XXXXXX0001', totalStays: 5, status: 'In-House' },
    { id: 'GST-002', name: 'Budi Santoso', email: 'budi.santoso@yahoo.com', phone: '085298765432', identity: '317105XXXXXX0003', totalStays: 12, status: 'Active' },
    { id: 'GST-003', name: 'Siti Nurhaliza', email: 'siti.nur@live.com', phone: '081311223344', identity: '140401XXXXXX0002', totalStays: 2, status: 'In-House' },
    { id: 'GST-004', name: 'Diana Wijaya', email: 'diana.w@outlook.com', phone: '082177889900', identity: '327301XXXXXX0005', totalStays: 1, status: 'Active' },
    { id: 'GST-005', name: 'Rizky Pratama', email: 'rizky.p@gmail.com', phone: '081266554433', identity: '147108XXXXXX0009', totalStays: 0, status: 'Blacklist' },
  ]);

  const filteredGuests = guests.filter(guest => 
    guest.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    guest.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In-House': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Active': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Blacklist': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="pb-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">Manajemen Data Tamu</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola data profil, identitas, dan riwayat menginap seluruh tamu hotel.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all active:scale-95">
          <FiUserPlus className="text-base" /> Tambah Tamu Baru
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Cari nama tamu, nomor telepon, atau ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* TABEL DATA TAMU */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="px-6 py-4">ID & Nama Tamu</th>
                <th className="px-6 py-4">Kontak</th>
                <th className="px-6 py-4">No. Identitas (KTP)</th>
                <th className="px-6 py-4 text-center">Total Kunjungan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y divide-gray-50">
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-800 text-sm mb-0.5">{guest.name}</div>
                    <div className="text-xs text-gray-400 font-mono">{guest.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-800 font-medium text-xs mb-0.5">{guest.phone}</div>
                    <div className="text-xs text-gray-400">{guest.email}</div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-600">
                    {guest.identity}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-gray-800">
                    {guest.totalStays} <span className="text-xs font-normal text-gray-400">Kali</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusBadge(guest.status)}`}>
                      {guest.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition-colors" title="Lihat Riwayat Transaksi">
                        <FiFileText />
                      </button>
                      <button className="p-2 text-amber-600 bg-amber-50 hover:bg-amber-500 hover:text-white rounded-lg transition-colors" title="Edit Profil">
                        <FiEdit2 />
                      </button>
                      <button className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-500 hover:text-white rounded-lg transition-colors" title="Hapus Data">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GuestManagement;