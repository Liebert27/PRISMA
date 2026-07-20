import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiDownload, FiSearch, FiFilter, 
  FiArrowDownLeft, FiArrowUpRight, FiX 
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../../api/axios'; // Tambahkan import API

const BukuKas = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State untuk form tambah transaksi
  const [formData, setFormData] = useState({
    transaction_type: '', // Diperbarui dari 'type' ke 'transaction_type' untuk mencocokkan DB jika form digunakan
    description: '',
    amount: ''
  });

  // State pencarian dan filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mengambil data dari backend
  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/transactions');
      if (response.data && response.data.success) {
        setTransactions(response.data.data);
      } else if (Array.isArray(response.data)) {
        setTransactions(response.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data buku kas:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  // Memecah format waktu dari database (contoh: 2026-05-14T10:30:00Z)
  const formatDateTime = (dateString) => {
    if (!dateString) return { date: '-', time: '-' };
    const dateObj = new Date(dateString);
    return {
      date: dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: dateObj.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB'
    };
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await api.post('/transactions', formData);
      alert("Transaksi berhasil disimpan ke dalam database!");
      setIsModalOpen(false);
      setFormData({ transaction_type: '', description: '', amount: '' }); // Reset form
      fetchTransactions(); // Refresh tabel
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal menyimpan transaksi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Logika Filter & Pencarian
  const filteredTransactions = transactions.filter(trx => {
    // Diperbarui: Sekarang memeriksa trx.transaction_type
    const matchFilter = filterType === 'All' || trx.transaction_type === filterType;
    const matchSearch = 
      (trx.description && trx.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (trx.id && trx.id.toString().toLowerCase().includes(searchQuery.toLowerCase()));
    return matchFilter && matchSearch;
  });

  return (
    <div className="pb-12 font-inter animate-[fadeIn_0.3s_ease-out]">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0a2e1f] tracking-tight mb-1">Buku Kas (Pembukuan)</h1>
          <p className="text-sm text-gray-500">Catat dan pantau seluruh arus kas masuk (Debit) dan keluar (Kredit).</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/accountant" className="text-[#c9a255] hover:text-[#0a2e1f] transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-gray-500">Buku Kas</li>
        </ol>
      </div>

      {/* --- ACTION BAR --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 p-4 mb-6 flex flex-col lg:flex-row justify-between items-center gap-4">
        <div className="flex gap-3 w-full lg:w-auto">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 lg:flex-none bg-[#0a2e1f] hover:bg-[#061d13] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-[#0a2e1f]/20 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <FiPlus className="text-lg text-[#c9a255]" /> Tambah Transaksi
          </button>
          <button className="flex-1 lg:flex-none bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors">
            <FiDownload className="text-[#c9a255]" /> Export Excel
          </button>
        </div>
        
        <div className="flex gap-3 w-full lg:w-auto">
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors cursor-pointer outline-none"
          >
            <option value="All">Semua Kas</option>
            <option value="Income">Pemasukan (In)</option>
            <option value="Expense">Pengeluaran (Out)</option>
          </select>
          <div className="relative w-full lg:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400 text-lg" />
            </div>
            <input 
              type="text" 
              placeholder="Cari transaksi..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm text-[#0a2e1f] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all bg-gray-50/50"
            />
          </div>
        </div>
      </div>

      {/* --- TABLE AREA --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="px-6 py-4">Info Transaksi</th>
                <th className="px-6 py-4">Waktu & Tanggal</th>
                <th className="px-6 py-4 text-right">Debit (Masuk)</th>
                <th className="px-6 py-4 text-right">Kredit (Keluar)</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600 divide-y divide-gray-50">
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-gray-500 text-sm">Memuat buku kas...</p>
                  </td>
                </tr>
              ) : filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-12 text-gray-500 text-sm">
                    {searchQuery ? "Tidak ada transaksi yang cocok." : "Belum ada catatan transaksi."}
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((trx) => {
                  const { date, time } = formatDateTime(trx.created_at);
                  return (
                    <tr key={trx.id} className="hover:bg-gray-50/80 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {/* Diperbarui: Menggunakan trx.transaction_type */}
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg ${trx.transaction_type === 'Income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
                            {trx.transaction_type === 'Income' ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                          </div>
                          <div>
                            <div className="font-bold text-gray-800 text-sm mb-0.5 group-hover:text-[#c9a255] transition-colors">{trx.description}</div>
                            <div className="text-[11px] font-mono text-gray-400">TRX-{trx.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-700">{date}</div>
                        <div className="text-xs text-gray-400">{time}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {/* Diperbarui: Menggunakan trx.transaction_type */}
                        {trx.transaction_type === 'Income' ? (
                          <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                            {formatRp(trx.amount)}
                          </span>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {/* Diperbarui: Menggunakan trx.transaction_type */}
                        {trx.transaction_type === 'Expense' ? (
                          <span className="font-bold text-rose-500 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100">
                            {formatRp(trx.amount)}
                          </span>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODAL TAMBAH TRANSAKSI --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => !isSubmitting && setIsModalOpen(false)}></div>
          
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 animate-[slideUp_0.2s_ease-out] flex flex-col overflow-hidden">
            
            <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-xl font-bold text-[#0a2e1f]">Pencatatan Baru</h2>
                <p className="text-xs text-gray-500 mt-1">Masukkan rincian mutasi kas manual.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                disabled={isSubmitting}
                className="w-8 h-8 rounded-full bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors flex items-center justify-center disabled:opacity-50"
              >
                <FiX className="text-lg" />
              </button>
            </div>
            
            <div className="p-8 bg-[#F8F5F0]/50">
              <form id="trx-form" onSubmit={handleAddTransaction} className="flex flex-col gap-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Jenis Transaksi</label>
                  <select 
                    name="transaction_type" 
                    value={formData.transaction_type} 
                    onChange={handleInputChange} 
                    required 
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm appearance-none transition-all cursor-pointer font-medium text-gray-700"
                  >
                    <option value="">-- Pilih Jenis --</option>
                    <option value="Income">Pemasukan Kas (Debit)</option>
                    <option value="Expense">Pengeluaran Kas (Kredit)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Keterangan / Deskripsi</label>
                  <input 
                    name="description" 
                    value={formData.description} 
                    onChange={handleInputChange} 
                    required 
                    type="text" 
                    placeholder="Cth: Pembayaran Vendor Laundry" 
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all text-gray-800" 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nominal (Rp)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-400 font-bold text-sm">Rp</span>
                    <input 
                      name="amount" 
                      value={formData.amount} 
                      onChange={handleInputChange} 
                      required 
                      type="number" 
                      min="0"
                      placeholder="150000" 
                      className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all text-gray-800 font-medium" 
                    />
                  </div>
                </div>
              </form>
            </div>
            
            <div className="px-8 py-5 border-t border-gray-100 bg-white flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)} 
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl text-sm font-bold transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button 
                type="submit" 
                form="trx-form" 
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-[#0a2e1f] hover:bg-[#061d13] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#0a2e1f]/20 transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2"
              >
                {isSubmitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : null}
                Simpan Transaksi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BukuKas;