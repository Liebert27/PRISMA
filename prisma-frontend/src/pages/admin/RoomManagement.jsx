import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiEdit2, FiGrid, FiSettings, FiCheckCircle, FiTool, 
  FiX, FiUploadCloud, FiSave 
} from 'react-icons/fi';
import api from '../../api/axios'; // Pastikan path import axios ini sesuai dengan struktur folder Anda

const RoomManagement = () => {
  // 1. State untuk Filter & Pencarian
  const [filterType, setFilterType] = useState('All');

  // 2. State untuk Data Kamar dari Database & Loading
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 3. State untuk Modal Tambah Kamar & Form Data
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  
  // Menyesuaikan dengan input form yang Anda buat
  const [newRoom, setNewRoom] = useState({
    name: '',
    type: '',
    rate: '',
    total: '',
    size: '',
    capacity: '',
    bedType: '',
    description: ''
  });

  // --- FUNGSI API: MENGAMBIL DATA KAMAR ---
  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/rooms'); // Pastikan endpoint ini ada di Laravel
      setRooms(response.data);
    } catch (error) {
      console.error("Gagal mengambil data kamar:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // --- FUNGSI PENDUKUNG ---
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Ready': return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', icon: <FiCheckCircle /> };
      case 'Occupied': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100', icon: <FiGrid /> };
      case 'On Cleaning': return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', icon: <FiSettings /> };
      case 'Maintenance': return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', icon: <FiTool /> };
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-100', icon: null };
    }
  };

  const formatRp = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  const filteredRooms = filterType === 'All' ? rooms : rooms.filter(r => r.type === filterType);

  // --- HANDLER MODAL & FORM ---
  const handleInputChange = (e) => {
    setNewRoom({ ...newRoom, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); // Simpan file asli untuk dikirim ke API
      setImagePreview(URL.createObjectURL(file)); // Preview untuk UI
    }
  };

  // --- FUNGSI API: MENYIMPAN DATA KAMAR BARU ---
 const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    
    // 1. Buat kode kamar otomatis karena di form UI tidak ada inputnya
    const randomCode = 'RM-' + Math.floor(1000 + Math.random() * 9000); // Contoh: RM-4921
    formData.append('code', randomCode);
    
    // 2. Masukkan data yang wajib ada di Laravel (Perhatikan mapping rate ke price)
    formData.append('name', newRoom.name);
    formData.append('type', newRoom.type);
    formData.append('price', newRoom.rate); // Mapping: React 'rate' -> Laravel 'price'
    formData.append('total', newRoom.total);
    
    // Opsional: Data lain seperti size, capacity, description (akan diabaikan Laravel jika belum ada kolom di database)
    formData.append('size', newRoom.size);
    formData.append('capacity', newRoom.capacity);
    formData.append('bedType', newRoom.bedType);
    formData.append('description', newRoom.description);

    // 3. Masukkan gambar jika ada
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await api.post('/rooms', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      alert("Kamar baru berhasil ditambahkan ke dalam sistem!");
      
      // Reset & Tutup Modal
      setIsModalOpen(false); 
      setImagePreview(null);
      setImageFile(null);
      setNewRoom({ name: '', type: '', rate: '', total: '', size: '', capacity: '', bedType: '', description: '' });
      
      // Refresh data tabel
      fetchRooms(); 
    } catch (error) {
      // Menangkap dan menampilkan error asli dari Laravel agar mudah diperbaiki
      console.error("Detail Error Backend:", error.response?.data);
      
      const serverMessage = error.response?.data?.message;
      alert(serverMessage ? `Gagal: ${serverMessage}` : "Terjadi kesalahan saat menyimpan data kamar.");
    }
  };

  return (
    <div className="pb-12">
      
      {/* --- HEADER --- */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">Pengaturan & Alokasi Kamar</h1>
          <p className="text-sm text-gray-500 mt-1">Konfigurasi tipe kamar, inventaris fisik, dan monitoring ketersediaan unit.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#c9a255] hover:bg-[#b5914c] text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg shadow-[#c9a255]/30 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <FiPlus className="text-base" /> Tambah Kamar Baru
        </button>
      </div>

      {/* --- CATEGORY FILTERS --- */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-4">
        {['All', 'Standard', 'Deluxe', 'Suite'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-xs font-bold transition-all ${
              filterType === type 
                ? 'bg-[#0a2e1f] text-white shadow-md' 
                : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {type === 'All' ? 'Semua Kategori' : `Kategori ${type}`}
          </button>
        ))}
      </div>

      {/* --- GRID DISPLAY KAMAR --- */}
      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => {
            const style = getStatusStyle(room.status);
            return (
              <div key={room.id} className="bg-white border border-gray-100 rounded-[1.5rem] p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between h-[280px] relative group overflow-hidden">
                
                {/* Gambar Background Tipis */}
                <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  {room.image ? (
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gray-200"></div>
                  )}
                </div>

                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#c9a255] uppercase tracking-widest block mb-1">
                      {room.type} {room.floor && `• ${room.floor}`}
                    </span>
                    <h3 className="text-2xl font-black text-[#0a2e1f] font-ivy tracking-tight">{room.name}</h3>
                  </div>
                  <span className={`px-2.5 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-1.5 ${style.bg} ${style.text} ${style.border}`}>
                    {style.icon}
                    {room.status || 'Ready'}
                  </span>
                </div>

                {/* Info Ketersediaan */}
                <div className="relative z-10 flex gap-4 my-2">
                  <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Tersedia</div>
                    <div className={`text-xl font-black ${room.available > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {room.available ?? room.total}
                    </div>
                  </div>
                  <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Total Unit</div>
                    <div className="text-xl font-black text-gray-800">{room.total}</div>
                  </div>
                </div>

                <div className="relative z-10 mt-auto pt-4 flex justify-between items-end border-t border-gray-100">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Tarif Dasar</p>
                    <p className="text-lg text-[#c9a255] font-bold">{formatRp(room.rate || room.price)}<span className="text-xs text-gray-400 font-normal">/mlm</span></p>
                  </div>
                  <button className="p-3 bg-[#F8F5F0] text-gray-400 rounded-xl hover:bg-[#0a2e1f] hover:text-[#c9a255] transition-all shadow-sm" title="Ubah Konfigurasi Kamar">
                    <FiEdit2 className="text-sm" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* --- MODAL TAMBAH KAMAR --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Latar Belakang Gelap (Backdrop) */}
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Kotak Modal Modern */}
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative z-10 animate-[slideUp_0.2s_ease-out]">
            
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-xl font-bold text-[#0a2e1f]">Tambah Tipe Kamar Baru</h2>
                <p className="text-xs text-gray-500 mt-1">Masukkan rincian spesifikasi dan harga kamar.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors flex items-center justify-center"
              >
                <FiX className="text-lg" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-8 overflow-y-auto bg-[#F8F5F0]/50">
              <form id="modal-room-form" onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
                
                {/* Kiri: Data Teks */}
                <div className="w-full lg:w-2/3 flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Kamar <span className="text-rose-500">*</span></label>
                      <input name="name" value={newRoom.name} onChange={handleInputChange} required type="text" placeholder="Contoh: Junior Suite" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Kategori <span className="text-rose-500">*</span></label>
                      <select name="type" value={newRoom.type} onChange={handleInputChange} required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all appearance-none">
                        <option value="">Pilih Kategori...</option>
                        <option value="Standard">Standard</option>
                        <option value="Deluxe">Deluxe</option>
                        <option value="Suite">Suite</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Tarif Dasar <span className="text-rose-500">*</span></label>
                      <input name="rate" value={newRoom.rate} onChange={handleInputChange} required type="number" placeholder="Rp 0" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Total Unit <span className="text-rose-500">*</span></label>
                      <input name="total" value={newRoom.total} onChange={handleInputChange} required type="number" placeholder="0" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Luas (m²)</label>
                      <input name="size" value={newRoom.size} onChange={handleInputChange} type="text" placeholder="32" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Kapasitas Tamu</label>
                      <input name="capacity" value={newRoom.capacity} onChange={handleInputChange} type="text" placeholder="Contoh: 2 Dewasa" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Tipe Kasur</label>
                      <input name="bedType" value={newRoom.bedType} onChange={handleInputChange} type="text" placeholder="Contoh: King Bed" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Deskripsi Kamar</label>
                    <textarea name="description" value={newRoom.description} onChange={handleInputChange} rows="3" placeholder="Tuliskan deksripsi singkat fasilitas kamar..." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm resize-none transition-all"></textarea>
                  </div>
                </div>

                {/* Kanan: Upload & Fasilitas */}
                <div className="w-full lg:w-1/3 flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-gray-200 pt-6 lg:pt-0 lg:pl-8">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2">Foto Kamar</label>
                    <div className="w-full h-40 border-2 border-dashed border-[#c9a255]/40 rounded-2xl flex flex-col items-center justify-center text-gray-400 bg-white relative overflow-hidden group cursor-pointer hover:bg-[#c9a255]/5 transition-colors">
                      <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover relative z-10" />
                      ) : (
                        <>
                          <FiUploadCloud className="text-3xl mb-2 text-[#c9a255] group-hover:scale-110 transition-transform" />
                          <span className="text-[11px] font-medium text-center px-4 leading-relaxed">Klik atau Tarik gambar ke sini<br/><span className="text-gray-300">(Maks. 2MB)</span></span>
                        </>
                      )}
                    </div>
                    {imagePreview && (
                      <button type="button" onClick={() => {setImagePreview(null); setImageFile(null);}} className="w-full mt-2 text-xs font-bold text-rose-500 hover:text-rose-700 transition-colors">Hapus Gambar</button>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2">Fasilitas Utama</label>
                    <div className="flex flex-col gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      {['Smart TV', 'Bathtub', 'Free Breakfast', 'High-Speed WiFi'].map((amenity, idx) => (
                        <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative flex items-center justify-center w-5 h-5 flex-shrink-0">
                            <input 
                              type="checkbox" 
                              className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded flex-shrink-0 checked:bg-[#c9a255] checked:border-[#c9a255] transition-colors cursor-pointer"
                            />
                            <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-sm font-medium text-gray-600 group-hover:text-[#0a2e1f] transition-colors">{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

              </form>
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-5 border-t border-gray-100 bg-white flex justify-end gap-3">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 text-sm font-bold transition-colors"
              >
                Batal
              </button>
              <button 
                type="submit" 
                form="modal-room-form"
                className="px-8 py-3 bg-[#0a2e1f] hover:bg-[#061d13] text-white rounded-xl shadow-lg shadow-[#0a2e1f]/20 text-sm font-bold flex items-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
              >
                <FiSave className="text-base text-[#c9a255]" /> Simpan Data Kamar
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;