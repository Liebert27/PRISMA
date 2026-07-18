import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useParams, useSearchParams } from 'react-router-dom';
import { FiShield, FiCalendar, FiCheckCircle, FiInfo } from 'react-icons/fi';
import api from '../../api/axios';

const Checkout = () => {
  const navigate = useNavigate();
  
  // 1. Ambil Parameter dari URL
  const { id } = useParams(); // ID Kamar
  const [searchParams] = useSearchParams();
  const checkIn = searchParams.get('check_in');
  const checkOut = searchParams.get('check_out');
  const totalRooms = parseInt(searchParams.get('rooms')) || 1;

  // 2. State Management
  const [room, setRoom] = useState(null);
  const [isFetchingRoom, setIsFetchingRoom] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  // State Form Data Diri
  const userData = JSON.parse(localStorage.getItem('user_data')) || {};
  const [formData, setFormData] = useState({
    name: userData.name || '',
    email: userData.email || '',
    phone: '',
    notes: ''
  });

  // 3. Fetch Data Kamar dari Database
  useEffect(() => {
    if (!checkIn || !checkOut) {
      alert("Detail tanggal tidak valid. Silakan mulai pencarian kembali.");
      navigate('/');
      return;
    }

    const fetchRoomDetail = async () => {
      try {
        setIsFetchingRoom(true);
        const response = await api.get(`/rooms/${id}`);
        if (response.data && response.data.success) {
          setRoom(response.data.data);
        } else if (response.data) {
          setRoom(response.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data kamar:", error);
        alert("Kamar tidak ditemukan.");
        navigate('/');
      } finally {
        setIsFetchingRoom(false);
      }
    };

    fetchRoomDetail();
  }, [id, checkIn, checkOut, navigate]);

  // 4. Kalkulasi Harga dan Tanggal
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)); 
    return diffDays > 0 ? diffDays : 1;
  };
  
  const nights = checkIn && checkOut ? calculateNights() : 1;
  const roomPrice = room ? room.price : 0;
  const totalPrice = roomPrice * nights * totalRooms;

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const formatDateIndo = (dateString) => {
    if (!dateString) return '';
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const getImageUrl = (path) => {
    if (!path) return '/image/room.webp'; 
    if (path.startsWith('http')) return path;
    return `http://localhost:8000/storage/${path}`;
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 5. Fungsi Submit API
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    if (!userData.id) {
      alert("Anda harus login terlebih dahulu untuk membuat reservasi.");
      navigate('/login');
      return;
    }

    if (!agreed) {
      alert("Mohon setujui ketentuan Syariah Hotel terlebih dahulu.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        user_id: userData.id,
        room_id: id,
        check_in_date: checkIn,
        check_out_date: checkOut,
        total_price: totalPrice,
        status: 'Confirmed',
        guest_name: formData.name, 
        guest_phone: formData.phone,
        notes: formData.notes
      };

      const response = await api.post('/reservations', payload);

      if (response.data && response.data.success) {
        alert("Reservasi Berhasil! Menunggu pembayaran saat Check-in.");
        navigate('/'); // Nanti bisa diubah ke /history jika halamannya sudah dibuat
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Terjadi kesalahan saat memproses reservasi.");
    } finally {
      setLoading(false);
    }
  };

  // Tampilan Loading saat mengambil data kamar
  if (isFetchingRoom || !room) {
    return (
      <div className="min-h-screen bg-[#F8F5F0] flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[#0a2e1f] font-bold">Menyiapkan pesanan Anda...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter selection:bg-[#c9a255] selection:text-white pt-24 md:pt-32">
      <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-6 lg:gap-10">
        
        {/* KOLOM KIRI: Form Data Diri & Persetujuan */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          
          <div className="mb-2">
            <h1 className="font-ivy text-3xl md:text-4xl text-[#0a2e1f] mb-2">Selesaikan Reservasi</h1>
            <p className="text-gray-500 text-sm">Silakan lengkapi data tamu di bawah ini untuk mengonfirmasi pesanan Anda.</p>
          </div>

          <form id="booking-form" onSubmit={handleBookingSubmit} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col gap-8">
            
            {/* Informasi Kontak */}
            <div>
              <h3 className="text-base font-bold text-[#0a2e1f] mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#0a2e1f] text-[#c9a255] flex items-center justify-center text-xs">1</span>
                Informasi Pemesan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Lengkap (Sesuai KTP)</label>
                  <input 
                    required 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-[#F8F5F0] border border-gray-200 rounded-xl py-3 px-4 text-sm text-[#0a2e1f] focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all" 
                    placeholder="Contoh: Budi Santoso" 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Email</label>
                  <input 
                    required 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-[#F8F5F0] border border-gray-200 rounded-xl py-3 px-4 text-sm text-[#0a2e1f] focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all" 
                    placeholder="email@contoh.com" 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nomor Telepon / WhatsApp</label>
                  <input 
                    required 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-[#F8F5F0] border border-gray-200 rounded-xl py-3 px-4 text-sm text-[#0a2e1f] focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all" 
                    placeholder="0812xxxxxx" 
                  />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Permintaan Khusus */}
            <div>
              <h3 className="text-base font-bold text-[#0a2e1f] mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#0a2e1f] text-[#c9a255] flex items-center justify-center text-xs">2</span>
                Permintaan Khusus <span className="text-xs text-gray-400 font-normal ml-1 tracking-normal capitalize">(Opsional)</span>
              </h3>
              <textarea 
                rows="2" 
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full bg-[#F8F5F0] border border-gray-200 rounded-xl py-3 px-4 text-sm text-[#0a2e1f] focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] transition-all resize-none" 
                placeholder="Contoh: Kamar bebas asap rokok, lantai atas, dll..."
              ></textarea>
            </div>

            {/* Persetujuan Syariah */}
            <div className="bg-[#0a2e1f] rounded-2xl p-5 md:p-6 flex gap-4 items-start relative overflow-hidden mt-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a255]/10 rounded-full blur-2xl"></div>
              <FiShield className="text-[#c9a255] text-2xl flex-shrink-0 mt-1 relative z-10" />
              <div className="relative z-10">
                <h4 className="font-bold text-white text-sm mb-1.5">Ketentuan Hotel Syariah</h4>
                <p className="text-[13px] text-gray-300 leading-relaxed mb-4">
                  Baaraka Hotel adalah akomodasi berprinsip Syariah. Pasangan yang menginap dalam satu kamar <strong>wajib menunjukkan bukti nikah sah</strong> (Buku Nikah / KTP beralamat sama) pada saat check-in. Pihak hotel berhak menolak tanpa pengembalian dana jika tamu tidak dapat memenuhi syarat ini.
                </p>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 flex-shrink-0 mt-0.5">
                    <input 
                      type="checkbox" 
                      className="peer appearance-none w-5 h-5 border-2 border-[#c9a255] rounded flex-shrink-0 checked:bg-[#c9a255] transition-colors cursor-pointer"
                      checked={agreed}
                      onChange={() => setAgreed(!agreed)}
                    />
                    <FiCheckCircle className="absolute text-[#0a2e1f] text-xs opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                  <span className="text-[13px] text-white/90 group-hover:text-white transition-colors leading-tight">
                    Saya menyetujui Ketentuan Syariah Hotel dan <Link to="/terms" className="text-[#c9a255] underline">Aturan Pembatalan</Link>.
                  </span>
                </label>
              </div>
            </div>

          </form>
        </div>

        {/* KOLOM KANAN: Ringkasan Pesanan (Sticky) */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 sticky top-24">
            <h3 className="font-ivy text-2xl text-[#0a2e1f] mb-5">Ringkasan Pesanan</h3>
            
            {/* Info Kamar */}
            <div className="flex gap-4 mb-5 pb-5 border-b border-gray-100">
              <img src={getImageUrl(room.image)} alt={room.name} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-[#0a2e1f] text-base">{room.name}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">{totalRooms} Kamar • {nights} Malam</p>
              </div>
            </div>

            {/* Tanggal */}
            <div className="grid grid-cols-2 gap-3 mb-5 pb-5 border-b border-gray-100">
              <div className="bg-[#F8F5F0] p-3 rounded-xl border border-gray-200">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                  <FiCalendar className="text-[#c9a255] text-xs" /> Check-in
                </div>
                <div className="font-bold text-sm text-[#0a2e1f]">{formatDateIndo(checkIn)}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">14:00 WIB</div>
              </div>
              <div className="bg-[#F8F5F0] p-3 rounded-xl border border-gray-200">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                  <FiCalendar className="text-[#c9a255] text-xs" /> Check-out
                </div>
                <div className="font-bold text-sm text-[#0a2e1f]">{formatDateIndo(checkOut)}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">12:00 WIB</div>
              </div>
            </div>

            {/* Rincian Harga */}
            <div className="flex flex-col gap-2.5 mb-6">
              <div className="flex justify-between text-[13px] text-gray-600">
                <span>Tarif Kamar ({nights} Malam)</span>
                <span>{formatRp(roomPrice * nights * totalRooms)}</span>
              </div>
              <div className="flex justify-between text-[13px] text-gray-600">
                <span>Pajak & Layanan (21%)</span>
                <span>Termasuk</span>
              </div>
              <div className="flex justify-between items-end mt-3 pt-3 border-t border-gray-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Pembayaran</span>
                <span className="text-xl font-bold text-[#c9a255]">{formatRp(totalPrice)}</span>
              </div>
            </div>

            <div className="bg-blue-50 text-blue-800 p-3 rounded-xl border border-blue-100 flex gap-2.5 items-start mb-6">
              <FiInfo className="text-base flex-shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed">Sistem belum menyediakan Payment Gateway. Pembayaran penuh dilakukan langsung di meja resepsionis saat Check-in.</p>
            </div>

            <button 
              type="submit" 
              form="booking-form"
              disabled={loading}
              className="w-full bg-[#c9a255] hover:bg-[#b5914c] transition-colors text-white font-bold text-[13px] tracking-wide uppercase text-center py-4 rounded-xl shadow-[0_10px_20px_rgba(201,162,85,0.3)] active:scale-95 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                "Konfirmasi Pesanan"
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;