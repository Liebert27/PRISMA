import React, { useState, useEffect } from 'react';
import { FiLogOut, FiLogIn, FiSearch, FiClock, FiCheckCircle, FiUser, FiCreditCard, FiAlignJustify, FiBriefcase } from 'react-icons/fi';
import Swal from 'sweetalert2';
import api from '../../api/axios';

const CheckInOut = () => {
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('checkin'); // 'checkin' atau 'checkout'
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const resData = await api.get('/reservations');
      if (resData.data && resData.data.success) {
        setReservations(resData.data.data);
      } else if (Array.isArray(resData.data)) {
        setReservations(resData.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data reservasi:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  const formatDateIndo = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  // --- LOGIKA FILTER TAB ---
  // Menunggu Check-In: Status Pending atau Confirmed
  const checkInList = reservations.filter(res => 
    (res.status === 'Pending' || res.status === 'Confirmed') &&
    ((res.guest_name || res.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || `INV-${res.id}`.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Menunggu Check-Out: Status Checked_In (In-House)
  const checkOutList = reservations.filter(res => 
    (res.status === 'Checked_In') && // <-- DIUBAH KE Checked_In
    ((res.guest_name || res.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || `INV-${res.id}`.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // --- AKSI CHECK-IN ---
  const processCheckIn = (res) => {
    Swal.fire({
      title: 'Proses Check-In?',
      html: `Pastikan tamu <b>${res.guest_name || res.user?.name}</b> telah menyelesaikan pembayaran dan menyerahkan kartu identitas (KTP).`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0a2e1f',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Ya, Check-In Tamu',
      cancelButtonText: 'Batal'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // <-- DIUBAH KE Checked_In
          await api.put(`/reservations/${res.id}`, { status: 'Checked_In' });
          Swal.fire({
            icon: 'success',
            title: 'Check-In Berhasil!',
            text: 'Tamu sekarang berstatus In-House.',
            confirmButtonColor: '#0a2e1f'
          });
          fetchData();
        } catch (error) {
          Swal.fire('Gagal!', 'Terjadi kesalahan saat memproses Check-In.', 'error');
        }
      }
    });
  };

  // --- AKSI CHECK-OUT ---
  const processCheckOut = (res) => {
    Swal.fire({
      title: 'Proses Check-Out?',
      html: `Selesaikan masa menginap tamu <b>${res.guest_name || res.user?.name}</b> (Kamar: ${res.room?.name}). Pastikan kunci telah dikembalikan.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#c9a255',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Ya, Check-Out Tamu',
      cancelButtonText: 'Batal'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // <-- DIUBAH KE Checked_Out
          await api.put(`/reservations/${res.id}`, { status: 'Checked_Out' });
          Swal.fire({
            icon: 'success',
            title: 'Check-Out Berhasil!',
            text: 'Masa menginap tamu telah selesai.',
            confirmButtonColor: '#0a2e1f'
          });
          fetchData();
        } catch (error) {
          Swal.fire('Gagal!', 'Terjadi kesalahan saat memproses Check-Out.', 'error');
        }
      }
    });
  };

  // **Visualisasi Kartu Tamu yang Diperbarui**
  const GuestCard = ({ res, type }) => (
    <div className="bg-white rounded-[1.5rem] p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col h-full gap-4 selection:bg-[#c9a255]">
      {/* Aksen warna di pinggir kartu */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${type === 'checkin' ? 'bg-[#0a2e1f]' : 'bg-[#c9a255]'}`}></div>
      
      {/* Bagian Atas: ID & Room */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-[11px] font-medium text-gray-400 uppercase tracking-widest">
          <span>#{res.id}</span>
          <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-gray-200">Kamar {res.room?.name || '-'}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FiUser className="text-slate-400" /> {res.guest_name || res.user?.name || 'Tamu'}
        </h3>
      </div>

      {/* Bagian Tengah: Grey Box untuk Dates */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex gap-4">
        <div className="flex-1 flex flex-col gap-2 text-center text-sm">
          <span className="flex items-center justify-center gap-1.5 text-emerald-600 font-medium"><FiLogIn/> Check-In</span>
          <span className="font-bold text-gray-800">{formatDateIndo(res.check_in_date)}</span>
          <span className="text-xs text-gray-400">14:00 WIB</span>
        </div>
        <div className="w-px bg-gray-200 my-1"></div> {/* Separator */}
        <div className="flex-1 flex flex-col gap-2 text-center text-sm">
          <span className="flex items-center justify-center gap-1.5 text-rose-600 font-medium"><FiLogOut/> Check-Out</span>
          <span className="font-bold text-gray-800">{formatDateIndo(res.check_out_date)}</span>
          <span className="text-xs text-gray-400">12:00 WIB</span>
        </div>
      </div>

      {/* Bagian Bawah: Bill & Status */}
      <div className="flex flex-col gap-2 mt-auto">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span className="flex items-center gap-1.5 font-medium"><FiCreditCard/> Tagihan</span>
          <span className="font-bold text-[#c9a255] text-xl">{formatRp(res.total_price)}</span>
        </div>
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
          <span>Status</span>
          <span className={`px-2 py-0.5 rounded ${res.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
            {res.status === 'Confirmed' ? 'LUNAS' : 'PENDING'}
          </span>
        </div>
      </div>

      {/* Bagian Tombol Aksi */}
      <button 
        onClick={() => type === 'checkin' ? processCheckIn(res) : processCheckOut(res)}
        className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg active:scale-95 uppercase tracking-wide
          ${type === 'checkin' 
            ? 'bg-[#0a2e1f] hover:bg-[#061d13] text-white shadow-[#0a2e1f]/20' 
            : 'bg-[#c9a255] hover:bg-[#b5914c] text-white shadow-[#c9a255]/20'
          }`}
      >
        {type === 'checkin' ? <><FiCheckCircle className="text-lg" /> Proses Check-In</> : <><FiLogOut className="text-lg" /> Proses Check-Out</>}
      </button>
    </div>
  );

  return (
    <div className="pb-12 animate-[fadeIn_0.3s_ease-out] font-inter">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight font-ivy">Resepsionis (Front Desk)</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola kedatangan dan keberangkatan tamu hari ini dengan cepat.</p>
      </div>

      {/* **TABS & SEARCH yang Diperbarui** */}
      <div className="bg-white rounded-[1.5rem] p-2 border border-gray-100 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Kontainer Tab dengan latar belakang abu-abu terang */}
        <div className="flex w-full md:w-auto bg-gray-50 rounded-xl p-1 gap-1">
          <button 
            onClick={() => setActiveTab('checkin')}
            className={`flex-1 md:w-48 py-2.5 px-4 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 
              ${activeTab === 'checkin' ? 'bg-white text-[#0a2e1f] shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {/* Ikon untuk Check-In */}
            <FiLogIn className={`${activeTab === 'checkin' ? 'text-[#0a2e1f]' : 'text-slate-400'}`} /> Menunggu Check-In
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white ${activeTab === 'checkin' ? 'bg-[#0a2e1f]' : 'bg-slate-400'}`}>
              {checkInList.length}
            </span>
          </button>
          <button 
            onClick={() => setActiveTab('checkout')}
            className={`flex-1 md:w-48 py-2.5 px-4 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 
              ${activeTab === 'checkout' ? 'bg-white text-[#c9a255] shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {/* Ikon untuk Check-Out */}
            <FiLogOut className={`${activeTab === 'checkout' ? 'text-[#c9a255]' : 'text-slate-400'}`} /> Menunggu Check-Out
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white ${activeTab === 'checkout' ? 'bg-[#c9a255]' : 'bg-slate-400'}`}>
              {checkOutList.length}
            </span>
          </button>
        </div>

        {/* Kolom Pencarian */}
        <div className="relative w-full md:w-64 shrink-0 px-2 md:px-0">
          <FiSearch className="absolute left-6 md:left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari tamu..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-2.5 bg-transparent border-none text-sm focus:outline-none text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* CONTENT AREA */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'checkin' ? (
            checkInList.length > 0 ? (
              checkInList.map(res => <GuestCard key={res.id} res={res} type="checkin" />)
            ) : (
              <div className="col-span-full bg-white p-12 text-center rounded-[2rem] border border-gray-100">
                <FiClock className="text-4xl text-gray-300 mx-auto mb-3" />
                <h3 className="text-gray-800 font-bold mb-1">Tidak Ada Kedatangan</h3>
                <p className="text-sm text-gray-500">Semua tamu sudah di-check-in atau tidak ada jadwal kedatangan.</p>
              </div>
            )
          ) : (
            checkOutList.length > 0 ? (
              checkOutList.map(res => <GuestCard key={res.id} res={res} type="checkout" />)
            ) : (
              <div className="col-span-full bg-white p-12 text-center rounded-[2rem] border border-gray-100">
                <FiCheckCircle className="text-4xl text-gray-300 mx-auto mb-3" />
                <h3 className="text-gray-800 font-bold mb-1">Tidak Ada Keberangkatan</h3>
                <p className="text-sm text-gray-500">Belum ada tamu yang menginap atau bersiap untuk keluar.</p>
              </div>
            )
          )}
        </div>
      )}

    </div>
  );
};

export default CheckInOut;