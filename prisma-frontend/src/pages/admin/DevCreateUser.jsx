import React, { useState } from 'react';
import api from '../../api/axios'; // Pastikan path ini mengarah ke file axios.js Anda

const DevCreateUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'admin' // Default value
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Mengirim data ke route developer yang baru dibuat
      const response = await api.post('/dev/create-user', formData);
      setMessage({ type: 'success', text: response.data.message });
      
      // Kosongkan form setelah berhasil
      setFormData({ name: '', email: '', password: '', role: 'admin' });
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Gagal membuat user. Cek console atau validasi email unik.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-inter">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        
        <div className="mb-6 text-center">
          <div className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full mb-2 tracking-widest uppercase">Developer Tool</div>
          <h1 className="text-2xl font-black text-gray-800">Quick Create User</h1>
          <p className="text-sm text-gray-500 mt-1">Gunakan form ini untuk membuat akun testing setelah migrate fresh.</p>
        </div>

        {message && (
          <div className={`p-4 rounded-xl text-sm font-medium mb-6 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleChange} required 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
              placeholder="Contoh: Admin Hotel"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Email</label>
            <input 
              type="email" name="email" value={formData.email} onChange={handleChange} required 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
              placeholder="admin@hotel.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Password</label>
            <input 
              type="text" name="password" value={formData.password} onChange={handleChange} required minLength="6"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
              placeholder="Minimal 6 karakter"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Role (Hak Akses)</label>
            <select 
              name="role" value={formData.role} onChange={handleChange} required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm appearance-none cursor-pointer"
            >
              <option value="admin">Admin / Resepsionis</option>
              <option value="owner">Owner / Pemilik</option>
              <option value="accounting">Accountant / Akuntan</option>
              <option value="housekeeping">Housekeeping</option>
              <option value="guest">Guest / Tamu</option>
            </select>
          </div>

          <button 
            type="submit" disabled={loading}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Menyimpan...' : 'Buat User Sekarang'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default DevCreateUser;