import React, { useState, useEffect } from 'react';
import { 
  FiRefreshCcw, FiCheckCircle, FiClock, FiSearch, 
  FiFilter, FiAlertCircle, FiCreditCard, FiUser 
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../../api/axios'; // Import API Axios

const ManajemenRefund = () => {
  const [refunds, setRefunds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Fungsi Mengambil Data dari Backend
  const fetchRefunds = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/refunds');
      if (response.data && response.data.success) {
        setRefunds(response.data.data);
      } else if (Array.isArray(response.data)) {
        setRefunds(response.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data refund:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRefunds();
  }, []);

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  // 2. Fungsi Memproses Refund (Update ke Database)
  const handleProcessRefund = async (id) => {
    const isConfirmed = window.confirm("Apakah Anda yakin sudah mentransfer dana ini ke rekening tamu? Aksi ini akan mengubah status menjadi Processed.");
    
    if (isConfirmed) {
      setIsProcessing(true);
      try {
        // Mengirim request update status ke backend
        await api.put(`/refunds/${id}`, { status: 'Processed' });
        
        alert("Refund berhasil diproses!");
        fetchRefunds(); // Refresh tabel setelah berhasil
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Gagal memproses refund. Pastikan koneksi server aman.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  // Logika Filter dan Pencarian
  const filteredRefunds = refunds.filter(ref => {
    const matchTab = ref.status === activeTab;
    
    // Gunakan fallback penamaan properti (berjaga-jaga jika struktur API berbeda)
    const refundCode = ref.refund_code || ref.id || '';
    const guestName = ref.guest_name || ref.guest || '';
    
    const matchSearch = 
      refundCode.toString().toLowerCase().includes(searchQuery.toLowerCase()) || 
      guestName.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchTab && matchSearch;
  });

  return (
    <div className="pb-12 font-inter animate-[fadeIn_0.3s_ease-out]">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0a2e1f] tracking-tight mb-1 flex items-center gap-2">
            <FiRefreshCcw className="text-[#c9a255]" /> Manajemen Refund
          </h1>
          <p className="text-sm text-gray-500">Kelola antrean pengembalian dana tamu akibat pembatalan sistem.</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/accountant" className="text-[#c9a255] hover:text-[#0a2e1f] transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-gray-500">Refund</li>
        </ol>
      </div>

      {/* --- WIDGET RINGKASAN --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Widget Pending */}
        <div className="bg-white rounded-[1.5rem] shadow-sm p-6 border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-1">Menunggu Diproses</p>
            <h3 className="text-3xl font-black text-gray-800 tracking-tight">
              {refunds.filter(r => r.status === 'Pending').length} <span className="text-sm font-medium text-gray-400">Pengajuan</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center text-amber-900 text-2xl shadow-lg shadow-amber-400/30 relative z-10 group-hover:-translate-y-1 transition-transform">
            <FiClock />
          </div>
        </div>

        {/* Widget Processed */}
        <div className="bg-white rounded-[1.5rem] shadow-sm p-6 border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-1">Berhasil Ditransfer</p>
            <h3 className="text-3xl font-black text-gray-800 tracking-tight">
              {refunds.filter(r => r.status === 'Processed').length} <span className="text-sm font-medium text-gray-400">Selesai</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/30 relative z-10 group-hover:-translate-y-1 transition-transform">
            <FiCheckCircle />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden">
        
        {/* --- TABS & TOOLS --- */}
        <div className="px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-5 bg-white">
          <div className="flex gap-2 w-full md:w-auto bg-gray-50 p-1.5 rounded-xl border border-gray-100">
            <button 
              onClick={() => setActiveTab('Pending')}
              className={`flex-1 md:flex-none px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'Pending' 
                  ? 'bg-white text-amber-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Antrean Pending
            </button>
            <button 
              onClick={() => setActiveTab('Processed')}
              className={`flex-1 md:flex-none px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'Processed' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Riwayat Selesai
            </button>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400 text-lg" />
              </div>
              <input 
                type="text" 
                placeholder="Cari ID Refund atau Nama..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 text-sm text-[#0a2e1f] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all bg-gray-50/50"
              />
            </div>
            <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors shadow-sm">
              <FiFilter />
            </button>
          </div>
        </div>

        {/* --- TABEL DATA --- */}
        <div className="overflow-x-auto p-0">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="px-6 py-4">ID Refund</th>
                <th className="px-6 py-4">Tamu & Reservasi</th>
                <th className="px-6 py-4">Rekening Tujuan</th>
                <th className="px-6 py-4 text-right">Nominal</th>
                <th className="px-6 py-4 text-center">Aksi / Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600 divide-y divide-gray-50">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-gray-500 text-sm">Memuat data refund...</p>
                  </td>
                </tr>
              ) : filteredRefunds.length > 0 ? (
                filteredRefunds.map((ref, index) => (
                  <tr key={index} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-5 align-top">
                      <span className="font-bold text-[#0a2e1f] block mb-1.5 group-hover:text-[#c9a255] transition-colors">{ref.refund_code || ref.id}</span>
                      <span className={`inline-flex text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                        ref.status === 'Pending' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      }`}>
                        {ref.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0 mt-0.5">
                          <FiUser />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 mb-0.5">{ref.guest_name || ref.guest}</p>
                          <p className="text-xs text-gray-500 mb-2 font-mono">INV: {ref.reservation_id || ref.resId}</p>
                          <p className="text-[11px] bg-[#F8F5F0] inline-block px-2.5 py-1 rounded-md border border-gray-200 text-gray-600 font-medium">
                            Alasan: {ref.reason}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-center gap-2 font-mono text-[13px] text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                        <FiCreditCard className="text-gray-400" />
                        {ref.bank_account || ref.bank || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-5 align-top text-right">
                      <p className="font-black text-rose-500 text-lg tracking-tight">{formatRp(ref.amount)}</p>
                    </td>
                    <td className="px-6 py-5 align-top text-center">
                      {ref.status === 'Pending' ? (
                        <button 
                          onClick={() => handleProcessRefund(ref.id)}
                          disabled={isProcessing}
                          className="bg-[#c9a255] hover:bg-[#b5914c] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-[#c9a255]/30 transition-all active:scale-95 inline-flex items-center gap-2 uppercase tracking-wide disabled:opacity-50"
                        >
                          <FiCheckCircle className="text-base" /> Proses Transfer
                        </button>
                      ) : (
                        <span className="text-emerald-600 bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-100 text-xs font-bold inline-flex items-center justify-center gap-2">
                          <FiCheckCircle className="text-base" /> Tuntas
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    <FiAlertCircle className="mx-auto text-4xl text-gray-300 mb-3" />
                    <p className="font-medium text-gray-600">Tidak ada data refund {activeTab.toLowerCase()} saat ini.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManajemenRefund;