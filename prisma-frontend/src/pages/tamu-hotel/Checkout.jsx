import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiCreditCard, FiCalendar, FiMoon, FiCheckCircle } from 'react-icons/fi';
import Swal from 'sweetalert2'; // Import SweetAlert2
import api from '../../api/axios';

const Checkout = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const checkIn = searchParams.get('check_in');
  const checkOut = searchParams.get('check_out');
  const roomsCount = searchParams.get('rooms') || 1;

  const [room, setRoom] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userData = JSON.parse(localStorage.getItem('user_data') || '{}');

  const [formData, setFormData] = useState({
    guest_name: userData.name || '',
    email: userData.email || '',
    phone: '',
    special_request: '',
    payment_method: 'Transfer Bank'
  });

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();

  useEffect(() => {
    const fetchRoomDetail = async () => {
      try {
        const response = await api.get(`/rooms/${id}`);
        if (response.data && response.data.success) {
          setRoom(response.data.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data kamar:", error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Data kamar tidak ditemukan!',
          confirmButtonColor: '#0a2e1f'
        });
        navigate('/rooms');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchRoomDetail();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        Swal.fire({
          icon: 'warning',
          title: 'Akses Ditolak',
          text: 'Anda harus login terlebih dahulu untuk melakukan pemesanan.',
          confirmButtonColor: '#c9a255'
        });
        navigate('/login');
        return;
      }

      const payload = {
        user_id: userData.id,
        room_id: id,
        check_in_date: checkIn,
        check_out_date: checkOut,
        total_rooms: roomsCount,
        guest_name: formData.guest_name,
        email: formData.email,
        phone: formData.phone,
        special_request: formData.special_request,
        payment_method: formData.payment_method,
        total_price: room.price * nights * roomsCount 
      };

      const response = await api.post('/reservations', payload);
      
      if (response.data && response.data.success) {
        // Pop-up SweetAlert Sukses
        Swal.fire({
          icon: 'success',
          title: 'Pemesanan Berhasil!',
          html: `Reservasi Anda di <b>Baaraka Syariah Hotel</b> telah terkonfirmasi.<br/>Kami menantikan kedatangan Anda.`,
          confirmButtonColor: '#0a2e1f',
          confirmButtonText: 'Kembali ke Beranda',
          allowOutsideClick: false // Mencegah user menutup dengan klik di luar
        }).then((result) => {
          if (result.isConfirmed) {
            navigate('/'); // Arahkan ke beranda setelah menekan tombol OK
          }
        });
      }
    } catch (error) {
      console.error("Error Checkout:", error);
      // Pop-up SweetAlert Error
      Swal.fire({
        icon: 'error',
        title: 'Pemesanan Gagal',
        text: error.response?.data?.message || "Terjadi kesalahan saat memproses pesanan Anda.",
        confirmButtonColor: '#0a2e1f'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(angka);
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#F8F5F0]">
        <div className="w-12 h-12 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[#0a2e1f] font-bold">Menyiapkan rincian pesanan Anda...</p>
      </div>
    );
  }

  const totalPrice = room ? (room.price * nights * roomsCount) : 0;

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-20 font-inter selection:bg-[#c9a255] selection:text-white">
      {/* Header Minimalis */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/rooms" className="flex items-center gap-2 text-gray-500 hover:text-[#0a2e1f] transition-colors font-bold text-sm">
            <FiArrowLeft className="text-lg" /> Kembali
          </Link>
          <div className="font-ivy text-xl font-bold text-[#0a2e1f]">Baaraka Syariah</div>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-[#0a2e1f] font-ivy tracking-tight">Penyelesaian Reservasi</h1>
          <p className="text-gray-500 mt-1">Lengkapi data diri Anda untuk mengamankan pesanan ini.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* KIRI: Form Pengisian Data */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a2e1f] mb-6 border-b border-gray-100 pb-4">Data Pemesan</h3>
              
              <form id="checkout-form" onSubmit={handleCheckout} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" name="guest_name" value={formData.guest_name} onChange={handleChange} required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Email</label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nomor Telepon / WhatsApp</label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Permintaan Khusus (Opsional)</label>
                  <textarea name="special_request" value={formData.special_request} onChange={handleChange} rows="3" placeholder="Contoh: Non-smoking room, extra bed..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-[#0a2e1f] focus:outline-none focus:border-[#c9a255] transition-colors resize-none"></textarea>
                </div>
              </form>
            </div>

            <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a2e1f] mb-6 border-b border-gray-100 pb-4">Metode Pembayaran</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-3 transition-colors ${formData.payment_method === 'Transfer Bank' ? 'border-[#c9a255] bg-[#c9a255]/5' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment_method" value="Transfer Bank" checked={formData.payment_method === 'Transfer Bank'} onChange={handleChange} className="mt-1 text-[#c9a255] focus:ring-[#c9a255]" />
                  <div>
                    <div className="font-bold text-[#0a2e1f]">Transfer Bank / Virtual Account</div>
                    <div className="text-xs text-gray-500 mt-1">BCA, BNI, Mandiri, BRI, BSI</div>
                  </div>
                </label>
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-3 transition-colors ${formData.payment_method === 'Bayar di Hotel' ? 'border-[#c9a255] bg-[#c9a255]/5' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment_method" value="Bayar di Hotel" checked={formData.payment_method === 'Bayar di Hotel'} onChange={handleChange} className="mt-1 text-[#c9a255] focus:ring-[#c9a255]" />
                  <div>
                    <div className="font-bold text-[#0a2e1f]">Bayar di Hotel (Pay at Hotel)</div>
                    <div className="text-xs text-gray-500 mt-1">Pembayaran tunai / kartu saat Check-in</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* KANAN: Rincian Pesanan (Sticky) */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-[2rem] shadow-lg shadow-[#0a2e1f]/5 border border-gray-100 overflow-hidden sticky top-28">
              <div className="h-48 relative">
                <img src={room?.image ? (room.image.startsWith('http') ? room.image : `http://localhost:8000/storage/${room.image}`) : '/image/room.webp'} alt={room?.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] font-bold text-[#c9a255] uppercase tracking-widest">{room?.type}</span>
                  <h3 className="text-xl font-ivy font-bold">{room?.name}</h3>
                </div>
              </div>

              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Check-In</span>
                    <span className="text-sm font-bold text-[#0a2e1f]">{formatDate(checkIn)}</span>
                    <span className="text-xs text-gray-500 mt-0.5">14:00 WIB</span>
                  </div>
                  <div className="h-8 w-[1px] bg-gray-200"></div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Check-Out</span>
                    <span className="text-sm font-bold text-[#0a2e1f]">{formatDate(checkOut)}</span>
                    <span className="text-xs text-gray-500 mt-0.5">12:00 WIB</span>
                  </div>
                </div>
                <div className="bg-[#F8F5F0] rounded-xl p-3 flex justify-around text-xs font-bold text-gray-600">
                  <span className="flex items-center gap-1.5"><FiMoon className="text-[#c9a255]"/> {nights} Malam</span>
                  <span className="flex items-center gap-1.5"><FiUser className="text-[#c9a255]"/> {roomsCount} Kamar</span>
                </div>
              </div>

              <div className="p-6 bg-gray-50">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Rincian Biaya</h4>
                <div className="flex justify-between text-sm mb-2 text-gray-600">
                  <span>Harga Kamar (x{roomsCount})</span>
                  <span>Rp {formatRp(room?.price)} /malam</span>
                </div>
                <div className="flex justify-between text-sm mb-4 text-gray-600 pb-4 border-b border-gray-200">
                  <span>Pajak & Layanan</span>
                  <span className="text-emerald-600 font-bold">Termasuk</span>
                </div>
                <div className="flex justify-between items-end mb-6">
                  <span className="text-sm font-bold text-[#0a2e1f]">Total Pembayaran</span>
                  <span className="text-2xl font-black text-[#c9a255] tracking-tight">Rp {formatRp(totalPrice)}</span>
                </div>

                <button 
                  type="submit" 
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="w-full bg-[#0a2e1f] hover:bg-[#061d13] text-white font-bold py-4 rounded-xl uppercase tracking-wide text-sm transition-all shadow-[0_10px_20px_rgba(10,46,31,0.2)] active:scale-95 disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <><FiCheckCircle className="text-lg"/> Konfirmasi Pesanan</>
                  )}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;