import React, { useState } from 'react';
import { FiCalendar, FiClock, FiXCircle, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const BookingHistory = () => {
  // Dummy Data Reservasi Tamu
  const [bookings, setBookings] = useState([
    { id: 'INV-20260610-001', room: 'Junior Suite', checkIn: '2026-06-20', checkOut: '2026-06-22', status: 'Confirmed', total: 6400000 },
    { id: 'INV-20260515-089', room: 'Deluxe Room', checkIn: '2026-05-18', checkOut: '2026-05-19', status: 'Cancelled', total: 850000 },
    { id: 'INV-20260410-112', room: 'Superior Room', checkIn: '2026-04-12', checkOut: '2026-04-14', status: 'Completed', total: 1300000 },
  ]);

  const [activeModal, setActiveModal] = useState(null); // 'cancel' atau 'reschedule'
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newCheckIn, setNewCheckIn] = useState('');

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  // --- LOGIKA OTOMATISASI SISTEM ---
  
  // 1. Pembatalan Otomatis
  const handleAutoCancel = () => {
    setBookings(bookings.map(b => b.id === selectedBooking.id ? { ...b, status: 'Cancelled' } : b));
    setActiveModal(null);
    alert('Pesanan berhasil dibatalkan. Dana (jika ada) telah diteruskan ke antrean Refund Keuangan.');
  };

  // 2. Reschedule Otomatis (Validasi Ketersediaan)
  const handleAutoReschedule = (e) => {
    e.preventDefault();
    if (!newCheckIn) return;

    // Simulasi Cek Ketersediaan Kamar secara Real-time
    const isAvailable = Math.random() > 0.3; // 70% peluang kamar tersedia

    if (isAvailable) {
      setBookings(bookings.map(b => b.id === selectedBooking.id ? { ...b, checkIn: newCheckIn, checkOut: 'Diperbarui' } : b));
      setActiveModal(null);
      alert('Reschedule Berhasil! Tanggal menginap Anda telah diperbarui tanpa menunggu persetujuan Admin.');
    } else {
      alert('Maaf, kamar tidak tersedia pada tanggal yang Anda pilih. Silakan pilih tanggal lain.');
    }
  };

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-24 px-4 font-inter">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-2">Riwayat Pesanan</h1>
        <p className="text-gray-500 text-sm mb-8">Kelola reservasi Anda secara mandiri.</p>

        <div className="flex flex-col gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between gap-6">
              
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-[#0a2e1f] text-lg">{booking.room}</h3>
                  <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                    booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' :
                    booking.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-4 font-mono">ID: {booking.id}</p>
                
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FiCalendar className="text-[#c9a255]" /> Check-in: <span className="font-bold">{booking.checkIn}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FiClock className="text-[#c9a255]" /> Total: <span className="font-bold text-[#0a2e1f]">{formatRp(booking.total)}</span>
                  </div>
                </div>
              </div>

              {/* Tampilkan tombol aksi HANYA jika status masih Confirmed */}
              {booking.status === 'Confirmed' && (
                <div className="flex flex-col gap-2 justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                  <button 
                    onClick={() => { setSelectedBooking(booking); setActiveModal('reschedule'); }}
                    className="w-full md:w-auto px-4 py-2 bg-[#F8F5F0] hover:bg-[#c9a255] hover:text-white transition-colors text-[#0a2e1f] text-xs font-bold rounded-lg uppercase tracking-wide"
                  >
                    Ubah Jadwal (Reschedule)
                  </button>
                  <button 
                    onClick={() => { setSelectedBooking(booking); setActiveModal('cancel'); }}
                    className="w-full md:w-auto px-4 py-2 bg-rose-50 hover:bg-rose-500 hover:text-white transition-colors text-rose-600 text-xs font-bold rounded-lg uppercase tracking-wide"
                  >
                    Batalkan Pesanan
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MODAL CANCEL */}
      {activeModal === 'cancel' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-8 max-w-md w-full animate-[slideUp_0.2s_ease-out]">
            <FiAlertCircle className="text-rose-500 text-4xl mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Batalkan Pesanan Ini?</h2>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Pesanan untuk <strong>{selectedBooking?.room}</strong> akan dibatalkan secara instan. Kebijakan pengembalian dana (refund) akan dihitung otomatis oleh sistem berdasarkan sisa waktu check-in.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setActiveModal(null)} className="flex-1 py-3 bg-gray-100 font-bold text-gray-600 rounded-xl hover:bg-gray-200">Kembali</button>
              <button onClick={handleAutoCancel} className="flex-1 py-3 bg-rose-500 font-bold text-white rounded-xl hover:bg-rose-600 shadow-lg shadow-rose-500/30">Ya, Batalkan</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RESCHEDULE */}
      {activeModal === 'reschedule' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-8 max-w-md w-full animate-[slideUp_0.2s_ease-out]">
            <FiCalendar className="text-[#c9a255] text-4xl mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Pilih Tanggal Baru</h2>
            <p className="text-sm text-gray-600 mb-6">Sistem akan langsung mengecek ketersediaan kamar dan memperbarui pesanan Anda.</p>
            
            <form onSubmit={handleAutoReschedule}>
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tanggal Check-in Baru</label>
                <input 
                  type="date" 
                  required 
                  onChange={(e) => setNewCheckIn(e.target.value)}
                  className="w-full bg-[#F8F5F0] border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#c9a255]" 
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 py-3 bg-gray-100 font-bold text-gray-600 rounded-xl hover:bg-gray-200">Batal</button>
                <button type="submit" className="flex-1 py-3 bg-[#c9a255] font-bold text-white rounded-xl hover:bg-[#b5914c] shadow-lg shadow-[#c9a255]/30">Cek Ketersediaan</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default BookingHistory;