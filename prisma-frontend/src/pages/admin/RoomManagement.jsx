import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiEdit2, FiGrid, FiSettings, FiCheckCircle, FiTool, 
  FiX, FiUploadCloud, FiSave, FiTrash2 
} from 'react-icons/fi';
import api from '../../api/axios';

const RoomManagement = () => {
  const [filterType, setFilterType] = useState('All');
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State Modal & Form
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editRoomId, setEditRoomId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const userData = JSON.parse(localStorage.getItem('user_data')) || {};
  const userRole = userData.role?.toLowerCase() || 'guest';
  
  // Mengganti 'total' dengan 'room_number'
  const initialFormState = {
    room_number: '', name: '', type: '', rate: '', size: '', capacity: '', bedType: '', description: ''
  };
  const [newRoom, setNewRoom] = useState(initialFormState);

  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/rooms'); 
      if (response.data && response.data.success) {
        setRooms(response.data.data || []);
      } else if (Array.isArray(response.data)) {
        setRooms(response.data);
      } else {
        setRooms([]);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setRooms([]); 
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Tersedia': 
      case 'Ready': return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', icon: <FiCheckCircle /> };
      case 'Penuh':
      case 'Occupied': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100', icon: <FiGrid /> };
      case 'Kotor':
      case 'On Cleaning': return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', icon: <FiSettings /> };
      case 'Perbaikan':
      case 'Maintenance': return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', icon: <FiTool /> };
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-100', icon: null };
    }
  };

  const formatRp = (angka) => {
    if (!angka) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://localhost:8000/storage/${path}`;
  };

  const validRooms = Array.isArray(rooms) ? rooms : [];
  const filteredRooms = filterType === 'All' ? validRooms : validRooms.filter(r => r.type === filterType);

  const handleInputChange = (e) => {
    setNewRoom({ ...newRoom, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const resetForm = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditRoomId(null);
    setImagePreview(null);
    setImageFile(null);
    setNewRoom(initialFormState);
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (room) => {
    setIsEditMode(true);
    setEditRoomId(room.id);
    setNewRoom({
      room_number: room.room_number || '', // Bind room_number dari data kamar
      name: room.name || '',
      type: room.type || '',
      rate: room.price || '',
      size: room.size || '',
      capacity: room.capacity || '',
      bedType: room.bed_type || '',
      description: room.description || ''
    });
    setImagePreview(room.image ? getImageUrl(room.image) : null);
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Konfirmasi penghapusan data kamar. Lanjutkan?")) return;
    
    try {
      await api.delete(`/rooms/${id}`);
      fetchRooms();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal menghapus data kamar.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData();
    formData.append('room_number', newRoom.room_number); // Kirim room_number
    formData.append('name', newRoom.name);
    formData.append('type', newRoom.type);
    formData.append('price', newRoom.rate);          
    formData.append('size', newRoom.size);
    formData.append('capacity', newRoom.capacity);
    formData.append('bed_type', newRoom.bedType);    
    formData.append('description', newRoom.description);
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (isEditMode) {
        formData.append('_method', 'PUT');
        await api.post(`/rooms/${editRoomId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        formData.append('status', 'Tersedia');
        await api.post('/rooms', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      resetForm();
      fetchRooms(); 
    } catch (error) {
      console.error(error.response?.data);
      alert(error.response?.data?.message || "Operasi penyimpanan gagal. Pastikan Nomor Kamar unik.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-12">
      
      {/* HEADER */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">Pengaturan & Alokasi Kamar</h1>
          <p className="text-sm text-gray-500 mt-1">Konfigurasi tipe kamar, inventaris fisik, dan monitoring ketersediaan unit.</p>
        </div>
        
        {(userRole === 'admin' || userRole === 'owner') && (
          <button 
            onClick={openAddModal}
            className="bg-[#c9a255] hover:bg-[#b5914c] text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg shadow-[#c9a255]/30 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <FiPlus className="text-base" /> Tambah Kamar Baru
          </button>
        )}
      </div>

      {/* FILTER BUTTONS */}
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

      {/* GRID KAMAR */}
      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-8 h-8 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-[1.5rem] text-gray-400">
          <FiGrid className="text-4xl mb-3 opacity-50" />
          <p>Data tipe kamar tidak ditemukan.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => {
            const style = getStatusStyle(room.status);
            return (
              <div key={room.id} className="bg-white border border-gray-100 rounded-[1.5rem] shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden group">
                
                {/* 1. BAGIAN FOTO */}
                <div className="w-full h-48 relative overflow-hidden bg-gray-50">
                  {room.image ? (
                    <img src={getImageUrl(room.image)} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                      <FiGrid className="text-4xl mb-2 opacity-50" />
                      <span className="text-xs font-medium">Tidak ada foto</span>
                    </div>
                  )}
                  
                  {/* Badge Status */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className={`px-3 py-1.5 rounded-xl shadow-sm backdrop-blur-md bg-white/95 border text-[10px] font-bold flex items-center gap-1.5 ${style.text} ${style.border}`}>
                      {style.icon}
                      {room.status || 'Tersedia'}
                    </span>
                  </div>
                </div>

                {/* 2. BAGIAN INFORMASI */}
                <div className="p-5 flex flex-col flex-1">
                  
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-[#c9a255] uppercase tracking-widest block mb-1">
                      {room.type} • NO. {room.room_number || '-'}
                    </span>
                    <h3 className="text-xl font-black text-[#0a2e1f] font-ivy tracking-tight line-clamp-1">{room.name}</h3>
                  </div>

                  <div className="flex gap-3 mb-4 mt-auto">
                    <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100 text-center">
                      <div className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Kapasitas</div>
                      <div className="text-sm font-black text-gray-800">
                        {room.capacity || '-'}
                      </div>
                    </div>
                    <div className="bg-[#F8F5F0] p-3 rounded-xl flex-1 border border-gray-100 text-center">
                      <div className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Luas (m²)</div>
                      <div className="text-sm font-black text-gray-800">{room.size || '-'}</div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between items-end border-t border-gray-100">
                    <div>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Tarif Dasar</p>
                      <p className="text-base text-[#c9a255] font-bold">{formatRp(room.price)}<span className="text-[10px] text-gray-400 font-normal">/mlm</span></p>
                    </div>
                    
                    {(userRole === 'admin' || userRole === 'owner') && (
                      <div className="flex gap-2">
                        <button onClick={() => openEditModal(room)} className="p-2.5 bg-gray-50 text-gray-500 rounded-lg hover:bg-[#0a2e1f] hover:text-[#c9a255] transition-all shadow-sm" title="Ubah Konfigurasi Kamar">
                          <FiEdit2 className="text-sm" />
                        </button>
                        <button onClick={() => handleDelete(room.id)} className="p-2.5 bg-gray-50 text-gray-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all shadow-sm" title="Hapus Kamar">
                          <FiTrash2 className="text-sm" />
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={resetForm}></div>

          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative z-10 animate-[slideUp_0.2s_ease-out]">
            
            <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-xl font-bold text-[#0a2e1f]">
                  {isEditMode ? 'Ubah Konfigurasi Kamar' : 'Tambah Kamar Baru'}
                </h2>
                <p className="text-xs text-gray-500 mt-1">Masukkan rincian spesifikasi dan harga kamar fisik.</p>
              </div>
              <button onClick={resetForm} className="w-8 h-8 rounded-full bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors flex items-center justify-center">
                <FiX className="text-lg" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto bg-[#F8F5F0]/50">
              <form id="modal-room-form" onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
                
                <div className="w-full lg:w-2/3 flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">No. Kamar <span className="text-rose-500">*</span></label>
                      <input name="room_number" value={newRoom.room_number} onChange={handleInputChange} required type="text" placeholder="Contoh: 101" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Kamar <span className="text-rose-500">*</span></label>
                      <input name="name" value={newRoom.name} onChange={handleInputChange} required type="text" placeholder="Contoh: Junior Suite City View" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Kategori <span className="text-rose-500">*</span></label>
                      <select name="type" value={newRoom.type} onChange={handleInputChange} required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all appearance-none">
                        <option value="">Pilih Kategori...</option>
                        <option value="Standard">Standard</option>
                        <option value="Deluxe">Deluxe</option>
                        <option value="Suite">Suite</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Tarif Dasar <span className="text-rose-500">*</span></label>
                      <input name="rate" value={newRoom.rate} onChange={handleInputChange} required type="number" placeholder="Rp 0" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Luas (m²)</label>
                      <input name="size" value={newRoom.size} onChange={handleInputChange} type="text" placeholder="32" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Kapasitas</label>
                      <input name="capacity" value={newRoom.capacity} onChange={handleInputChange} type="text" placeholder="2 Dewasa" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Tipe Kasur</label>
                      <input name="bedType" value={newRoom.bedType} onChange={handleInputChange} type="text" placeholder="King Bed" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Deskripsi Kamar</label>
                    <textarea name="description" value={newRoom.description} onChange={handleInputChange} rows="3" placeholder="Tuliskan deskripsi singkat fasilitas kamar..." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c9a255]/50 focus:border-[#c9a255] text-sm resize-none transition-all"></textarea>
                  </div>
                </div>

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
                </div>

              </form>
            </div>

            <div className="px-8 py-5 border-t border-gray-100 bg-white flex justify-end gap-3">
              <button 
                type="button"
                onClick={resetForm}
                disabled={isSubmitting}
                className="px-6 py-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 text-sm font-bold transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button 
                type="submit" 
                form="modal-room-form"
                disabled={isSubmitting}
                className="px-8 py-3 bg-[#0a2e1f] hover:bg-[#061d13] text-white rounded-xl shadow-lg shadow-[#0a2e1f]/20 text-sm font-bold flex items-center gap-2 transition-all active:scale-95 uppercase tracking-wide disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <FiSave className="text-base text-[#c9a255]" />
                )}
                {isEditMode ? 'Perbarui Data' : 'Simpan Data Kamar'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;