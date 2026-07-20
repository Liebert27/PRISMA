import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiSearch, FiCheckCircle, FiClock, 
  FiMapPin, FiX, FiUser, FiCalendar, FiCreditCard, FiEdit 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import api from '../../api/axios';

const ReservationManagement = () => {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState([]); 
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newRes, setNewRes] = useState({
    guest_name: '',
    guest_phone: '',
    room_id: '',
    check_in_date: '',
    check_out_date: ''
  });

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const resData = await api.get('/reservations');
      if (resData.data && resData.data.success) {
        setReservations(resData.data.data.sort((a, b) => b.id - a.id));
      } else if (Array.isArray(resData.data)) {
        setReservations(resData.data.sort((a, b) => b.id - a.id));
      }

      const roomData = await api.get('/rooms');
      if (roomData.data && roomData.data.success) {
        setRooms(roomData.data.data);
      } else if (Array.isArray(roomData.data)) {
        setRooms(roomData.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data:", error);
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
    return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getStatusBadge = (status) => {
    const s = status ? status.toLowerCase() : '';
    switch (s) {
      case 'confirmed': return <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 w-fit"><FiCheckCircle /> Confirmed</span>;
      case 'pending': return <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 w-fit"><FiClock /> Pending</span>;
      case 'checked_in': return <span className="bg-blue-50 text-blue-600 border border-blue-200 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 w-fit"><FiMapPin /> In-House</span>;
      case 'completed': 
      case 'checked_out': return <span className="bg-gray-100 text-gray-600 border border-gray-200 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 w-fit"><FiCheckCircle /> Selesai</span>;
      case 'canceled': 
      case 'cancelled': return <span className="bg-rose-50 text-rose-600 border border-rose-200 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 w-fit"><FiX /> Batal</span>;
      default: return <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-bold">{status}</span>;
    }
  };

  const handleStatusChange = (id, currentStatus) => {
    Swal.fire({
      title: 'Ubah Status Reservasi',
      input: 'select',
      inputOptions: {
        'Pending': 'Pending',
        'Confirmed': 'Confirmed',
        'Checked_In': 'In-House (Checked-In)',
        'Completed': 'Selesai (Completed)',
        'Cancelled': 'Batal (Cancelled)'      
      },
      inputValue: currentStatus,
      showCancelButton: true,
      confirmButtonColor: '#0a2e1f',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Simpan Perubahan',
      cancelButtonText: 'Batal'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.put(`/reservations/${id}`, { status: result.value });
          Swal.fire({
            icon: 'success',
            title: 'Berhasil!',
            text: 'Status reservasi telah diperbarui.',
            confirmButtonColor: '#0a2e1f'
          });
          fetchData(); 
        } catch (error) {
          console.error(error);
          Swal.fire('Gagal!', error.response?.data?.message || 'Terjadi kesalahan saat mengubah status.', 'error');
        }
      }
    });
  };

  const filteredReservations = reservations.filter(res => {
    const matchStatus = statusFilter === 'All' || res.status === statusFilter;
    const matchSearch = (res.guest_name || res.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                        `INV-${res.id}`.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleWalkInSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedRoom = rooms.find(r => r.id === parseInt(newRes.room_id));
    let totalPrice = 0;
    if (selectedRoom && newRes.check_in_date && newRes.check_out_date) {
      const start = new Date(newRes.check_in_date);
      const end = new Date(newRes.check_out_date);
      const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)) || 1;
      totalPrice = selectedRoom.price * diffDays;
    }

    const payload = {
      user_id: JSON.parse(localStorage.getItem('user_data'))?.id || 1, 
      room_id: newRes.room_id,
      check_in_date: newRes.check_in_date,
      check_out_date: newRes.check_out_date,
      total_price: totalPrice,
      status: 'Confirmed', 
      guest_name: newRes.guest_name,
      guest_phone: newRes.guest_phone,
      notes: 'Reservasi Offline (Walk-in)'
    };

    try {
      await api.post('/reservations', payload);
      Swal.fire({
        icon: 'success',
        title: 'Walk-in Berhasil!',
        text: 'Reservasi offline berhasil ditambahkan.',
        confirmButtonColor: '#0a2e1f'
      });
      setIsModalOpen(false);
      setNewRes({ guest_name: '', guest_phone: '', room_id: '', check_in_date: '', check_out_date: '' });
      fetchData(); 
    } catch (error) {
      console.error(error);
      Swal.fire('Gagal!', error.response?.data?.message || "Gagal memproses reservasi walk-in.", 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-12 animate-[fadeIn_0.3s_ease-out]">
      
      {/* HEADER */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight font-ivy">Manajemen Reservasi</h1>
          <p className="text-sm text-gray-500 mt-1">Pantau pesanan masuk dan kelola status tamu.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#0a2e1f] hover:bg-[#061d13] text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg shadow-[#0a2e1f]/30 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <FiPlus className="text-[#c9a255] text-lg" /> Tambah Walk-in
        </button>
      </div>

      {/* FILTER & SEARCH */}
      <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto scrollbar-hide">
          {['All', 'Pending', 'Confirmed', 'Checked_In', 'Completed', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap text-xs font-bold transition-all ${
                statusFilter === status 
                  ? 'bg-[#c9a255]/10 text-[#c9a255]' 
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {status === 'All' ? 'Semua Status' : status.replace('_', '-')}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari nama atau INV..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255] transition-colors"
          />
        </div>
      </div>

      {/* TABEL DATA */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">ID Pesanan</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Tamu</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Akomodasi / Kamar</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Tanggal (In - Out)</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Total Harga</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-gray-500 text-sm">Memuat data reservasi...</p>
                  </td>
                </tr>
              ) : filteredReservations.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-gray-500 text-sm">
                    Tidak ada data reservasi yang sesuai.
                  </td>
                </tr>
              ) : (
                filteredReservations.map((res) => (
                  <tr key={res.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-[#0a2e1f] text-sm whitespace-nowrap">INV-{res.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-sm text-gray-800">{res.guest_name || res.user?.name || 'Tamu'}</div>
                      <div className="text-[10px] text-gray-500">{res.guest_phone || res.user?.email || '-'}</div>
                    </td>
                    
                    {/* --- PEMBARUAN KOLOM KAMAR --- */}
                    <td className="p-4">
                      <div className="font-bold text-sm text-[#0a2e1f] whitespace-nowrap">
                        {res.room?.name || 'Tipe Kamar'}
                      </div>
                      <span className="inline-block mt-1 bg-[#c9a255]/10 text-[#c9a255] border border-[#c9a255]/20 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase whitespace-nowrap">
                        NO. RUANGAN: {res.room?.room_number || res.room_id || '-'}
                      </span>
                    </td>

                    <td className="p-4 text-xs text-gray-600 whitespace-nowrap">
                      <div className="font-bold text-[#0a2e1f]">{formatDateIndo(res.check_in_date)}</div>
                      <div className="text-gray-400 text-[10px]">s/d {formatDateIndo(res.check_out_date)}</div>
                    </td>
                    <td className="p-4 font-bold text-sm text-[#c9a255] whitespace-nowrap">{formatRp(res.total_price)}</td>
                    <td className="p-4">{getStatusBadge(res.status)}</td>
                    
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => handleStatusChange(res.id, res.status)}
                        className="bg-[#0a2e1f]/5 text-[#0a2e1f] hover:bg-[#0a2e1f] hover:text-[#c9a255] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 mx-auto border border-[#0a2e1f]/10"
                      >
                        <FiEdit /> Ubah Status
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TAMBAH WALK-IN */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl relative z-10 animate-[slideUp_0.2s_ease-out] overflow-hidden">
            
            <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-[#0a2e1f] text-white">
              <div>
                <h2 className="text-xl font-bold font-ivy text-[#c9a255]">Reservasi Walk-in</h2>
                <p className="text-xs text-white/60 mt-1">Input tamu yang datang memesan langsung.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <FiX className="text-lg" />
              </button>
            </div>

            <form onSubmit={handleWalkInSubmit} className="p-8 bg-[#F8F5F0]/50 flex flex-col gap-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Tamu <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" required value={newRes.guest_name} onChange={(e) => setNewRes({...newRes, guest_name: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255]" placeholder="Nama Sesuai KTP" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nomor Handphone</label>
                  <input type="tel" value={newRes.guest_phone} onChange={(e) => setNewRes({...newRes, guest_phone: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255]" placeholder="08xxxxxxxxxx" />
                </div>
              </div>

              {/* --- PEMBARUAN DROPDOWN PILIH KAMAR WALK-IN --- */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Pilih Kamar Fisik <span className="text-rose-500">*</span></label>
                <select required value={newRes.room_id} onChange={(e) => setNewRes({...newRes, room_id: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255] cursor-pointer">
                  <option value="">-- Pilih Kamar Tersedia --</option>
                  {rooms.filter(r => r.status === 'Tersedia' || r.status === 'Ready').map(room => (
                    <option key={room.id} value={room.id}>
                      Pintu {room.room_number || room.id} - {room.name} (Rp {formatRp(room.price).replace('Rp', '')}/malam)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Check-In <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input type="date" required value={newRes.check_in_date} onChange={(e) => setNewRes({...newRes, check_in_date: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255]" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Check-Out <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input type="date" required min={newRes.check_in_date} value={newRes.check_out_date} onChange={(e) => setNewRes({...newRes, check_out_date: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#c9a255]" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-3 pt-5 border-t border-gray-200">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 bg-white text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
                  Batal
                </button>
                <button type="submit" disabled={isSubmitting} className="px-8 py-3 bg-[#c9a255] hover:bg-[#b5914c] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#c9a255]/30 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-70">
                  {isSubmitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : <FiCheckCircle />}
                  Simpan Reservasi
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ReservationManagement;