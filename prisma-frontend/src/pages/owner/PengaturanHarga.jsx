import React, { useState } from 'react';
import { FiTag, FiEdit3, FiX, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const PengaturanHarga = () => {
  // Dummy Data: Daftar Kamar dan Harga
  const [rooms, setRooms] = useState([
    { id: 1, code: 'RM-001', name: 'Junior Suite', type: 'Suite', price: 3200000 },
    { id: 2, code: 'RM-002', name: 'Grand Deluxe', type: 'Deluxe', price: 1500000 },
    { id: 3, code: 'RM-003', name: 'Deluxe Room', type: 'Deluxe', price: 850000 },
    { id: 4, code: 'RM-004', name: 'Superior Room', type: 'Standard', price: 650000 },
    { id: 5, code: 'RM-005', name: 'Standard Room', type: 'Standard', price: 450000 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [newPrice, setNewPrice] = useState('');

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const handleOpenModal = (room) => {
    setSelectedRoom(room);
    setNewPrice(room.price);
    setIsModalOpen(true);
  };

  const handleSavePrice = (e) => {
    e.preventDefault();
    if (newPrice <= 0) {
      alert("Nominal harga tidak valid!");
      return;
    }

    // Mengubah harga di state (Simulasi simpan ke database)
    setRooms(rooms.map(r => r.id === selectedRoom.id ? { ...r, price: parseInt(newPrice) } : r));
    setIsModalOpen(false);
    
    // Tampilkan notifikasi sukses sementara
    alert(`Harga untuk tipe ${selectedRoom.name} berhasil diperbarui menjadi ${formatRp(newPrice)}`);
  };

  return (
    <div className="pb-12 font-inter">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2 mb-1">
            <FiTag className="text-amber-500" /> Pengaturan Harga Kamar
          </h1>
          <p className="text-sm text-slate-500">Kelola dan sesuaikan tarif dasar sewa kamar secara real-time.</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/owner" className="text-amber-500 hover:text-slate-800 transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-slate-500">Harga Kamar</li>
        </ol>
      </div>

      {/* --- ALERT INFO --- */}
      <div className="bg-amber-50 border border-amber-200 rounded-[1.5rem] p-5 mb-8 flex items-start gap-4 shadow-sm">
        <div className="bg-amber-100 p-2 rounded-xl flex-shrink-0">
          <FiAlertCircle className="text-amber-600 text-xl" />
        </div>
        <p className="text-sm text-amber-800 leading-relaxed">
          <strong className="font-bold">Perhatian:</strong> Perubahan harga yang Anda lakukan di sini akan langsung berlaku untuk semua tamu yang melakukan pemesanan (booking) baru melalui sistem. Tagihan reservasi yang sudah dibuat sebelumnya tidak akan terpengaruh.
        </p>
      </div>

      {/* --- GRID DAFTAR KAMAR --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-lg transition-all group relative overflow-hidden h-[180px]">
            
            {/* Watermark Tipis di Background */}
            <div className="absolute -bottom-6 -right-4 text-7xl text-slate-50 opacity-[0.03] group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 pointer-events-none">
              <FiTag />
            </div>

            <div className="relative z-10">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                {room.type} • {room.code}
              </span>
              <h3 className="text-xl font-black text-slate-800 leading-tight group-hover:text-amber-500 transition-colors">
                {room.name}
              </h3>
            </div>

            <div className="relative z-10 flex items-end justify-between mt-auto pt-4 border-t border-slate-50">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Tarif Per Malam</p>
                <p className="text-2xl font-black text-slate-800 tracking-tight">{formatRp(room.price)}</p>
              </div>
              <button 
                onClick={() => handleOpenModal(room)}
                className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:bg-amber-500 hover:text-white flex items-center justify-center transition-all shadow-sm active:scale-95"
                title="Ubah Harga"
              >
                <FiEdit3 className="text-xl" />
              </button>
            </div>
            
          </div>
        ))}
      </div>

      {/* --- MODAL EDIT HARGA --- */}
      {isModalOpen && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl relative z-10 animate-[slideUp_0.2s_ease-out] overflow-hidden flex flex-col">
            
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <FiTag className="text-amber-500" /> Ubah Tarif Kamar
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="w-8 h-8 rounded-full bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 flex items-center justify-center transition-colors"
              >
                <FiX className="text-lg" />
              </button>
            </div>
            
            {/* Modal Body */}
            <form onSubmit={handleSavePrice} className="p-8 bg-slate-50/50">
              
              <div className="mb-6 p-5 bg-white rounded-[1rem] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 text-xl font-bold">
                  {selectedRoom.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Tipe Kamar</p>
                  <p className="font-black text-slate-800 text-base">{selectedRoom.name} <span className="text-slate-400 font-medium text-xs">({selectedRoom.type})</span></p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Nominal Harga Baru (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400 font-bold">Rp</span>
                  <input 
                    type="number" 
                    required
                    min="10000"
                    step="1000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg font-black text-slate-800 transition-all shadow-sm"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="w-1/3 py-3.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors text-sm"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="w-2/3 py-3.5 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 text-sm uppercase tracking-wide"
                >
                  <FiCheckCircle className="text-lg" /> Simpan Harga
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PengaturanHarga;