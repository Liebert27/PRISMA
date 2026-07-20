import React, { useState, useEffect } from 'react';
import { FiDollarSign, FiEdit3, FiX, FiSave, FiSearch, FiTrendingUp, FiArrowRight, FiLayers } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const PengaturanHarga = () => {
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // State untuk Modal Edit Harga Massal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [newPrice, setNewPrice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mengambil Data Kamar
  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/rooms');
      if (response.data && response.data.success) {
        setRooms(response.data.data);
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

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  // Grouping Data Berdasarkan Kategori (Nama Kamar)
  const groupedCategories = Object.values(rooms.reduce((acc, room) => {
    if (!acc[room.name]) {
      acc[room.name] = { 
        name: room.name, 
        type: room.type, 
        price: room.price, 
        total_units: 1 
      };
    } else {
      acc[room.name].total_units += 1;
    }
    return acc;
  }, {}));

  // Kalkulasi Metrik
  const avgPrice = groupedCategories.length > 0 ? groupedCategories.reduce((sum, c) => sum + Number(c.price || 0), 0) / groupedCategories.length : 0;
  const highestPrice = groupedCategories.length > 0 ? Math.max(...groupedCategories.map(c => Number(c.price || 0))) : 0;

  // Membuka Modal
  const handleEditClick = (category) => {
    setSelectedCategory(category);
    setNewPrice(category.price || '');
    setIsModalOpen(true);
  };

  // Menyimpan Harga Baru (Mass Update)
  const handleSavePrice = async (e) => {
    e.preventDefault();
    if (!selectedCategory) return;
    setIsSubmitting(true);

    try {
      await api.put('/rooms/bulk-price', {
        name: selectedCategory.name,
        price: newPrice
      });

      alert(`Tarif untuk kategori ${selectedCategory.name} berhasil diperbarui menjadi ${formatRp(newPrice)}`);
      setIsModalOpen(false);
      fetchRooms(); // Refresh data
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal memperbarui harga kamar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter Pencarian
  const filteredCategories = groupedCategories.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-12 font-inter animate-[fadeIn_0.3s_ease-out]">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2 mb-1 font-ivy">
            <FiDollarSign className="text-amber-500" /> Strategi Tarif
          </h1>
          <p className="text-sm text-slate-500">Penyesuaian tarif massal berdasarkan kategori inventaris.</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/owner" className="text-amber-500 hover:text-slate-800 transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-slate-500">Tarif Kamar</li>
        </ol>
      </div>

      {/* --- WIDGET METRIK HARGA --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#1e293b] rounded-[1.5rem] p-6 shadow-lg shadow-slate-800/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Rata-Rata Tarif Hotel</p>
            <h3 className="text-3xl font-black text-amber-400 tracking-tight">
              {isLoading ? '...' : formatRp(avgPrice)} <span className="text-sm font-medium text-slate-400 font-inter">/ malam</span>
            </h3>
          </div>
          <div className="absolute bottom-6 right-6 text-white/10 text-5xl z-0 group-hover:scale-110 transition-transform duration-500">
            <FiTrendingUp />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tarif Tertinggi (Premium)</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">
              {isLoading ? '-' : formatRp(highestPrice)}
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 text-2xl group-hover:scale-110 transition-transform">
            <FiDollarSign />
          </div>
        </div>
      </div>

      {/* --- TABEL KATEGORI HARGA --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden">
        
        {/* Search Bar */}
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="font-bold text-slate-800 w-full sm:w-auto">Master Data Kategori</h3>
          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiSearch className="text-slate-400 text-lg" />
            </div>
            <input 
              type="text" 
              placeholder="Cari Kategori..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 text-sm text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all bg-white shadow-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto p-0">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white text-slate-400 text-[11px] uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-5 font-bold">Kategori & Tipe</th>
                <th className="px-6 py-5 font-bold text-center">Distribusi Unit</th>
                <th className="px-6 py-5 font-bold text-right">Tarif Dasar (Rp)</th>
                <th className="px-6 py-5 font-bold text-center">Tindakan</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600 divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-slate-500 text-sm font-medium">Memuat data kategori kamar...</p>
                  </td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-12 text-slate-500 font-medium">
                    Tidak ada kategori yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((category, index) => (
                  <tr key={index} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-0.5">{category.type}</span>
                      <span className="font-bold text-slate-700 text-base">{category.name}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 px-3 py-1 rounded-lg font-bold">
                        <FiLayers /> {category.total_units} Unit
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-black text-slate-800 text-lg">{formatRp(category.price)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => handleEditClick(category)}
                        className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-800 text-slate-600 hover:text-amber-400 px-4 py-2 rounded-lg text-xs font-bold transition-colors shadow-sm"
                      >
                        <FiEdit3 /> Sesuaikan Harga
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODAL EDIT HARGA (RESTORED UI) --- */}
      {isModalOpen && selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" onClick={() => !isSubmitting && setIsModalOpen(false)}></div>
          
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 animate-[slideUp_0.2s_ease-out] flex flex-col overflow-hidden border border-slate-100">
            
            {/* Header Modal */}
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-start bg-white">
              <div>
                <span className="inline-block px-2.5 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-widest rounded-md mb-2">
                  Penyesuaian Tarif Massal
                </span>
                <h2 className="text-2xl font-black text-slate-800 font-ivy">{selectedCategory.name}</h2>
                <p className="text-xs text-slate-500 font-medium mt-1">Modifikasi {selectedCategory.total_units} unit ({selectedCategory.type}) secara sinkron.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                disabled={isSubmitting}
                className="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center disabled:opacity-50"
              >
                <FiX className="text-lg" />
              </button>
            </div>
            
            {/* Body Modal */}
            <div className="p-8 bg-slate-50/50">
              <form id="price-form" onSubmit={handleSavePrice} className="flex flex-col gap-6">
                
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tarif Lama</span>
                  <span className="font-bold text-slate-400 line-through decoration-slate-300">{formatRp(selectedCategory.price)}</span>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Masukkan Tarif Baru (Rp)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input 
                      type="number" 
                      min="0"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      required 
                      autoFocus
                      className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 text-xl font-black text-slate-800 transition-colors shadow-inner" 
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 leading-tight">
                    <FiArrowRight className="text-amber-500 shrink-0"/> Tarif baru akan langsung aktif dan berlaku untuk seluruh unit di kategori ini.
                  </p>
                </div>

              </form>
            </div>
            
            {/* Footer Modal */}
            <div className="px-8 py-5 border-t border-slate-100 bg-white flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)} 
                disabled={isSubmitting}
                className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-sm font-bold transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button 
                type="submit" 
                form="price-form" 
                disabled={isSubmitting || newPrice === '' || newPrice === selectedCategory.price?.toString()}
                className="px-8 py-3 bg-[#1e293b] hover:bg-black text-amber-400 rounded-xl text-sm font-bold shadow-lg shadow-slate-800/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? <span className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></span> : <FiSave />}
                Terapkan Harga Baru
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default PengaturanHarga;