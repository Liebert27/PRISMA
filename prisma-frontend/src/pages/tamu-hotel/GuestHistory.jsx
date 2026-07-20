import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiClock, FiCheckCircle, FiFileText, FiX, FiCalendar, 
  FiMapPin, FiBox, FiArrowLeft, FiLogOut, FiXCircle 
} from 'react-icons/fi';
import Swal from 'sweetalert2'; 
import api from '../../api/axios';

const GuestHistory = () => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State untuk Voucher Modal
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [userData] = useState(() => {
    const saved = localStorage.getItem('user_data');
    return saved ? JSON.parse(saved) : null;
  });

  // Dipisahkan agar bisa dipanggil ulang setelah cancel/reschedule
  const fetchHistory = useCallback(async () => {
    if (!userData || !userData.id) return;
    try {
      // Kita tarik datanya (bisa saja dari endpoint umum)
      const response = await api.get('/reservations');
      
      let allData = [];
      if (response.data && response.data.success) {
        allData = response.data.data;
      } else if (Array.isArray(response.data)) {
        allData = response.data;
      }

      // --- KUNCI PERBAIKAN: FILTER DATA DI FRONTEND ---
      // Hanya ambil reservasi yang user_id-nya persis sama dengan ID pengguna yang sedang login
      const myReservations = allData.filter(res => res.user_id === userData.id);
      
      const sortedData = myReservations.sort((a, b) => b.id - a.id);
      setReservations(sortedData);

    } catch (error) {
      console.error("Gagal mengambil riwayat pesanan:", error);
    } finally {
      setIsLoading(false);
    }
  }, [userData]);

  useEffect(() => {
    if (!userData || !userData.id) {
      alert("Sesi Anda telah berakhir. Silakan login kembali.");
      navigate('/');
      return;
    }
    
    setIsLoading(true);
    fetchHistory();
  }, [navigate, userData, fetchHistory]);

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const formatDateIndo = (dateString) => {
    if (!dateString) return '';
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  // Fungsi penentu gaya warna berdasarkan status reservasi
  const getStatusBadge = (status) => {
    const s = status ? status.toLowerCase() : '';
    switch (s) {
      case 'confirmed':
        return <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit"><FiCheckCircle /> Confirmed</span>;
      case 'pending':
        return <span className="bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit"><FiClock /> Pending</span>;
      case 'checked_in':
      case 'checked-in':
        return <span className="bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit"><FiMapPin /> In-House</span>;
      case 'completed':
      case 'checked_out':
      case 'checked-out':
        return <span className="bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit"><FiCheckCircle /> Selesai</span>;
      case 'canceled':
      case 'cancelled':
      case 'batal':
        return <span className="bg-rose-50 text-rose-600 border border-rose-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit"><FiXCircle /> Dibatalkan</span>;
      default:
        return <span className="bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">{status}</span>;
    }
  };

  // --- LOGIKA CANCEL ---
  const handleCancel = (id) => {
    Swal.fire({
      title: 'Batalkan Pesanan?',
      text: "Apakah Anda yakin ingin membatalkan pesanan ini? Tindakan ini tidak dapat dikembalikan.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Ya, Batalkan!',
      cancelButtonText: 'Kembali'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.post(`/reservations/${id}/cancel`);
          Swal.fire({
            icon: 'success',
            title: 'Dibatalkan!',
            text: 'Pesanan Anda telah berhasil dibatalkan.',
            confirmButtonColor: '#0a2e1f'
          });
          fetchHistory(); // Refresh data tanpa loading full screen
        } catch (error) {
          Swal.fire('Gagal!', 'Terjadi kesalahan saat membatalkan.', 'error');
        }
      }
    });
  };

  // --- LOGIKA RESCHEDULE ---
  const handleReschedule = (reservation) => {
    Swal.fire({
      title: 'Ubah Jadwal Menginap',
      html: `
        <div class="flex flex-col gap-4 mt-4 text-left">
          <div>
            <label class="text-xs font-bold text-gray-500 uppercase">Check-In Baru</label>
            <input type="date" id="new_check_in" class="w-full border-2 border-gray-200 rounded-xl p-3 mt-1 focus:border-[#c9a255] outline-none" min="${new Date().toISOString().split('T')[0]}" value="${reservation.check_in_date}">
          </div>
          <div>
            <label class="text-xs font-bold text-gray-500 uppercase">Check-Out Baru</label>
            <input type="date" id="new_check_out" class="w-full border-2 border-gray-200 rounded-xl p-3 mt-1 focus:border-[#c9a255] outline-none" min="${new Date().toISOString().split('T')[0]}" value="${reservation.check_out_date}">
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonColor: '#c9a255',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Simpan Perubahan',
      cancelButtonText: 'Batal',
      preConfirm: () => {
        const checkIn = document.getElementById('new_check_in').value;
        const checkOut = document.getElementById('new_check_out').value;
        if (!checkIn || !checkOut || checkIn >= checkOut) {
          Swal.showValidationMessage('Tanggal Check-out harus setelah Check-in!');
          return false;
        }
        return { check_in_date: checkIn, check_out_date: checkOut };
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.post(`/reservations/${reservation.id}/reschedule`, result.value);
          Swal.fire({
            icon: 'success',
            title: 'Berhasil!',
            text: 'Jadwal menginap Anda telah diperbarui.',
            confirmButtonColor: '#0a2e1f'
          });
          fetchHistory(); // Refresh data tanpa loading full screen
        } catch (error) {
          Swal.fire('Gagal!', 'Terjadi kesalahan saat mengubah jadwal.', 'error');
        }
      }
    });
  };

  const openVoucher = (res) => {
    setSelectedVoucher(res);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVoucher = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedVoucher(null), 300);
    document.body.style.overflow = 'auto';
  };

  const handleLogout = () => {
    localStorage.removeItem('user_data');
    localStorage.removeItem('token');
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8F5F0] flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[#0a2e1f] font-bold">Memuat riwayat pemesanan Anda...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter pt-24 md:pt-32 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 hover:text-[#c9a255] font-bold text-sm mb-4 transition-colors">
              <FiArrowLeft /> Kembali ke Beranda
            </button>
            <h1 className="text-3xl font-ivy font-black text-[#0a2e1f] tracking-tight">Riwayat Pemesanan</h1>
            <p className="text-sm text-gray-500 mt-1">Kelola tiket digital dan lihat riwayat menginap Anda di Baaraka Hotel.</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col text-right">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tamu Terdaftar</span>
              <span className="text-sm font-bold text-[#0a2e1f]">{userData?.name || 'Tamu'}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#c9a255]/20 text-[#c9a255] flex items-center justify-center font-black text-lg">
              {userData?.name ? userData.name.charAt(0).toUpperCase() : 'T'}
            </div>
            <div className="w-px h-8 bg-gray-200 mx-1"></div>
            <button onClick={handleLogout} className="text-gray-400 hover:text-rose-500 transition-colors p-2" title="Keluar">
              <FiLogOut className="text-lg" />
            </button>
          </div>
        </div>

        {/* LIST RESERVASI */}
        {reservations.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <FiBox className="text-3xl text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-[#0a2e1f] mb-2">Belum Ada Riwayat</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">Anda belum pernah melakukan pemesanan kamar. Yuk, rencanakan liburan syariah Anda bersama kami.</p>
            <button onClick={() => navigate('/rooms')} className="bg-[#c9a255] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-[#b5914c] transition-colors">
              Pesan Kamar Sekarang
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reservations.map((res) => {
              // Cek status untuk memunculkan/menyembunyikan tombol Cancel & Reschedule
              const resStatus = (res.status || '').toLowerCase();
              const canModify = resStatus !== 'canceled' && resStatus !== 'cancelled' && resStatus !== 'batal' && resStatus !== 'completed' && resStatus !== 'selesai' && resStatus !== 'checked_out' && resStatus !== 'checked-out';

              return (
                <div key={res.id} className="bg-white rounded-[1.5rem] p-6 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full group">
                  
                  <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-50">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">ID Pesanan: INV-{res.id}</span>
                      <h3 className="text-lg font-black text-[#0a2e1f] font-ivy">{res.room?.name || 'Tipe Kamar'}</h3>
                    </div>
                    {getStatusBadge(res.status)}
                  </div>

                  <div className="flex gap-4 mb-6 flex-1">
                    <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                        <FiCalendar className="text-[#c9a255]" /> Check-in
                      </div>
                      <div className="font-bold text-sm text-[#0a2e1f]">{formatDateIndo(res.check_in_date)}</div>
                    </div>
                    <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                        <FiCalendar className="text-[#c9a255]" /> Check-out
                      </div>
                      <div className="font-bold text-sm text-[#0a2e1f]">{formatDateIndo(res.check_out_date)}</div>
                    </div>
                  </div>

                  {/* Bagian Harga & Tombol Aksi */}
                  <div className="flex flex-col gap-3 mt-auto pt-4 border-t border-gray-50">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Total Harga</p>
                        <p className="text-lg font-black text-[#0a2e1f]">{formatRp(res.total_price)}</p>
                      </div>
                      <button 
                        onClick={() => openVoucher(res)}
                        className="bg-[#0a2e1f]/5 text-[#0a2e1f] hover:bg-[#0a2e1f] hover:text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-colors border border-gray-200 hover:border-[#0a2e1f]"
                      >
                        <FiFileText /> Tiket Digital
                      </button>
                    </div>

                    {/* Tombol Cancel & Reschedule (Hanya muncul jika belum selesai/batal) */}
                    {canModify && (
                      <div className="flex gap-2 w-full pt-3 border-t border-gray-50/50">
                        <button 
                          onClick={() => handleReschedule(res)}
                          className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          <FiClock /> Reschedule
                        </button>
                        <button 
                          onClick={() => handleCancel(res.id)}
                          className="flex-1 bg-rose-50 text-rose-600 hover:bg-rose-100 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          <FiXCircle /> Batalkan
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- MODAL VOUCHER (TIKET DIGITAL) --- */}
      {isModalOpen && selectedVoucher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0a2e1f]/80 backdrop-blur-sm" onClick={closeVoucher}></div>
          
          <div className="bg-[#F8F5F0] w-full max-w-md rounded-[2rem] shadow-2xl relative z-10 animate-[slideUp_0.3s_ease-out] overflow-hidden flex flex-col">
            
            {/* Header Tiket */}
            <div className="bg-[#0a2e1f] p-6 text-center relative border-b-4 border-[#c9a255]">
              <button onClick={closeVoucher} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
                <FiX className="text-2xl" />
              </button>
              <h2 className="text-[#c9a255] font-black tracking-widest uppercase text-xs mb-2">Voucher Menginap</h2>
              <h1 className="text-3xl font-ivy text-white">Baaraka Hotel</h1>
            </div>

            {/* Badan Tiket */}
            <div className="p-8 bg-white relative">
              {/* Efek Sobekan Kertas (Kiri Kanan) */}
              <div className="absolute -left-3 -top-3 w-6 h-6 bg-[#0a2e1f] rounded-full"></div>
              <div className="absolute -right-3 -top-3 w-6 h-6 bg-[#0a2e1f] rounded-full"></div>
              
              <div className="text-center mb-6">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">ID Reservasi</p>
                <p className="text-xl font-black text-[#0a2e1f] tracking-widest">INV-{selectedVoucher.id}</p>
                <div className="mt-2 flex justify-center">{getStatusBadge(selectedVoucher.status)}</div>
              </div>

              <div className="border-t-2 border-dashed border-gray-200 py-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-medium">Nama Tamu</span>
                  <span className="text-sm font-bold text-[#0a2e1f] text-right">{selectedVoucher.guest_name || userData.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-medium">Tipe Kamar</span>
                  <span className="text-sm font-bold text-[#0a2e1f] text-right">{selectedVoucher.room?.name || 'Kamar'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-medium">Check-In</span>
                  <span className="text-sm font-bold text-[#0a2e1f] text-right">{formatDateIndo(selectedVoucher.check_in_date)}<br/><span className="text-[10px] text-gray-400 font-normal">Mulai 14:00 WIB</span></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-medium">Check-Out</span>
                  <span className="text-sm font-bold text-[#0a2e1f] text-right">{formatDateIndo(selectedVoucher.check_out_date)}<br/><span className="text-[10px] text-gray-400 font-normal">Maks 12:00 WIB</span></span>
                </div>
              </div>

              <div className="border-t-2 border-dashed border-gray-200 pt-6 text-center">
                <p className="text-[10px] text-gray-500 leading-relaxed mb-4">
                  Tunjukkan voucher ini kepada resepsionis saat kedatangan. Pastikan membawa kartu identitas (KTP) dan Buku Nikah yang sah sesuai ketentuan syariah hotel.
                </p>
                <div className="bg-gray-100 rounded-xl py-3 px-4 inline-block text-xs font-mono font-bold text-gray-500 tracking-widest">
                  || | ||| | || | ||| || ||
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuestHistory;