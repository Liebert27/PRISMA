import React, { useState, useEffect } from 'react';
import { FiSearch, FiUser, FiMail, FiPhone, FiCalendar, FiEye, FiShield } from 'react-icons/fi';
import api from '../../api/axios';

const GuestManagement = () => {
  const [guests, setGuests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // State Modal Detail
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Ambil Data Tamu (Users dengan role 'guest' atau semua user)
  const fetchGuests = async () => {
    try {
      setIsLoading(true);
      // Kita asumsikan endpoint backendnya adalah /users atau /guests
      const response = await api.get('/users'); 
      
      if (response.data && response.data.success) {
        // Filter hanya yang role-nya bukan admin (opsional, tergantung backend Anda)
        const guestData = response.data.data.filter(user => user.role !== 'admin' && user.role !== 'owner');
        setGuests(guestData);
      } else if (Array.isArray(response.data)) {
        const guestData = response.data.filter(user => user.role !== 'admin' && user.role !== 'owner');
        setGuests(guestData);
      }
    } catch (error) {
      console.error("Gagal mengambil data tamu:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  const formatDateIndo = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  // Logika Pencarian
  const filteredGuests = guests.filter(guest => 
    (guest.name && guest.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (guest.email && guest.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleViewDetails = (guest) => {
    setSelectedGuest(guest);
    setIsModalOpen(true);
  };

  return (
    <div className="pb-12 font-inter">
      
      {/* HEADER & PENCARIAN */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">Manajemen Data Tamu</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola informasi pelanggan dan riwayat pendaftaran mereka.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Cari nama atau email..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#c9a255] shadow-sm transition-all"
          />
        </div>
      </div>

      {/* TABEL DATA TAMU */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Profil Tamu</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Kontak</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tanggal Bergabung</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-gray-500 text-sm">Memuat data tamu...</p>
                  </td>
                </tr>
              ) : filteredGuests.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-gray-500 text-sm">
                    {searchQuery ? "Tidak ada tamu yang cocok dengan pencarian Anda." : "Belum ada tamu yang terdaftar."}
                  </td>
                </tr>
              ) : (
                filteredGuests.map((guest) => (
                  <tr key={guest.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    
                    {/* Profil (Nama & Email) */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#c9a255]/10 text-[#c9a255] flex items-center justify-center font-bold text-lg shrink-0">
                          {guest.name ? guest.name.charAt(0).toUpperCase() : <FiUser />}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-[#0a2e1f]">{guest.name}</div>
                          <div className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                            <FiMail className="text-gray-400" /> {guest.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Kontak (No HP) */}
                    <td className="p-4">
                      <div className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                        <FiPhone className="text-gray-400" /> {guest.phone || <span className="text-gray-300 italic">Belum diisi</span>}
                      </div>
                    </td>

                    {/* Tanggal Join */}
                    <td className="p-4">
                      <div className="text-sm text-gray-600 flex items-center gap-1.5">
                        <FiCalendar className="text-gray-400" /> {formatDateIndo(guest.created_at)}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 w-fit">
                        <FiShield /> Active
                      </span>
                    </td>

                    {/* Aksi */}
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => handleViewDetails(guest)}
                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors inline-flex items-center justify-center"
                        title="Lihat Detail Tamu"
                      >
                        <FiEye size={16} />
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DETAIL TAMU */}
      {isModalOpen && selectedGuest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 animate-[slideUp_0.2s_ease-out] overflow-hidden flex flex-col">
            
            {/* Header Modal - Banner Gaya Kartu Identitas */}
            <div className="bg-[#0a2e1f] px-8 pt-8 pb-6 text-center relative border-b-4 border-[#c9a255]">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
                <FiX className="text-2xl" />
              </button>
              
              <div className="w-20 h-20 rounded-full bg-white text-[#c9a255] mx-auto flex items-center justify-center text-3xl font-black shadow-lg mb-3">
                {selectedGuest.name ? selectedGuest.name.charAt(0).toUpperCase() : <FiUser />}
              </div>
              <h2 className="text-2xl font-ivy text-white">{selectedGuest.name}</h2>
              <p className="text-[#c9a255] text-xs uppercase tracking-widest font-bold mt-1">Tamu Terdaftar</p>
            </div>

            {/* Body Modal */}
            <div className="p-8 bg-[#F8F5F0]/50 space-y-5">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center shrink-0">
                    <FiMail />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Alamat Email</span>
                    <span className="text-sm font-medium text-gray-800">{selectedGuest.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-gray-50 pt-4">
                  <div className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center shrink-0">
                    <FiPhone />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Nomor HP / WA</span>
                    <span className="text-sm font-medium text-gray-800">{selectedGuest.phone || 'Belum ditambahkan'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-gray-50 pt-4">
                  <div className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center shrink-0">
                    <FiCalendar />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Bergabung Sejak</span>
                    <span className="text-sm font-medium text-gray-800">{formatDateIndo(selectedGuest.created_at)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-8 py-5 border-t border-gray-100 bg-white text-center">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 text-sm font-bold transition-colors"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default GuestManagement;