import React, { useState } from 'react';
import { FiSearch, FiUserCheck, FiFileText, FiCheckCircle, FiX, FiAlertCircle, FiClock } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const FrontDesk = () => {
  // Data dummy tamu yang dijadwalkan Check-in HARI INI
  const [arrivals, setArrivals] = useState([
    {
      id: "INV-20260512-001",
      guestName: "Budi Santoso",
      room: "Junior Suite (Kamar 201)",
      pax: "2 Dewasa",
      payment: "Lunas",
      status: "Expected",
      eta: "14:00 WIB"
    },
    {
      id: "INV-20260512-045",
      guestName: "Keluarga Ahmad Fauzi",
      room: "Family Suite (Kamar 305)",
      pax: "2 Dewasa, 2 Anak",
      payment: "Belum Lunas",
      status: "Expected",
      eta: "15:30 WIB"
    },
    {
      id: "INV-20260512-089",
      guestName: "Siti Aminah",
      room: "Deluxe Room (Kamar 102)",
      pax: "1 Dewasa",
      payment: "Lunas",
      status: "Checked-In",
      eta: "13:15 WIB"
    }
  ]);

  const [selectedGuest, setSelectedGuest] = useState(null);
  const [syariahValidated, setSyariahValidated] = useState(false);

  const getStatusBadge = (status) => {
    return status === 'Checked-In' 
      ? 'bg-green-100 text-green-700' 
      : 'bg-yellow-100 text-yellow-700';
  };

  const handleCheckIn = (e) => {
    e.preventDefault();
    if (!syariahValidated && selectedGuest.pax.includes("2 Dewasa")) {
      alert("Mohon centang Validasi Dokumen Syariah terlebih dahulu untuk tamu pasangan!");
      return;
    }
    alert(`Proses Check-In untuk ${selectedGuest.guestName} berhasil! Kunci kamar dapat diserahkan.`);
    setSelectedGuest(null);
    setSyariahValidated(false);
  };

  return (
    <>
      {/* Content Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h1 className="text-2xl font-normal text-gray-800 m-0">Front Desk & Check-in</h1>
        <ol className="flex items-center gap-2 text-sm text-gray-500 mt-2 md:mt-0">
          <li><Link to="/admin" className="text-blue-600 hover:underline">Dashboard</Link></li>
          <li>/</li>
          <li className="text-gray-500">Front Desk</li>
        </ol>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded shadow-sm border-t-4 border-[#28a745]">
        <div className="px-4 py-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50/50">
          <div>
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <FiClock className="text-[#28a745]" /> Kedatangan Hari Ini (12 Mei 2026)
            </h3>
          </div>
          
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Cari / Scan ID Reservasi..." 
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#28a745] focus:ring-1 focus:ring-[#28a745]"
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400 text-lg" />
          </div>
        </div>

        {/* Table Area */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 text-gray-700 text-sm border-b border-gray-200">
                <th className="px-4 py-3 font-semibold">ID Reservasi</th>
                <th className="px-4 py-3 font-semibold">Nama Tamu & Kapasitas</th>
                <th className="px-4 py-3 font-semibold">Kamar Alokasi</th>
                <th className="px-4 py-3 font-semibold text-center">Pembayaran</th>
                <th className="px-4 py-3 font-semibold text-center">Status</th>
                <th className="px-4 py-3 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600">
              {arrivals.map((guest, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-[#007bff]">{guest.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-gray-800">{guest.guestName}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{guest.pax}</div>
                  </td>
                  <td className="px-4 py-3 font-medium">{guest.room}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${guest.payment === 'Lunas' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {guest.payment}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getStatusBadge(guest.status)}`}>
                      {guest.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {guest.status === 'Expected' ? (
                      <button 
                        onClick={() => { setSelectedGuest(guest); setSyariahValidated(false); }}
                        className="bg-[#28a745] hover:bg-[#218838] text-white px-3 py-1.5 rounded transition-colors text-xs font-bold shadow-sm flex items-center gap-1 mx-auto"
                      >
                        <FiUserCheck /> Proses Check-In
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs font-bold italic">Selesai</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODAL PROSES CHECK-IN --- */}
      {selectedGuest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedGuest(null)}></div>

          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative z-10 animate-[fadeIn_0.2s_ease-out] flex flex-col overflow-hidden">
            
            <div className="px-6 py-4 border-b border-gray-200 bg-[#28a745] text-white flex justify-between items-center">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <FiUserCheck className="text-xl" /> Proses Check-In Tamu
              </h2>
              <button onClick={() => setSelectedGuest(null)} className="text-white/80 hover:text-white transition-colors p-1">
                <FiX className="text-2xl" />
              </button>
            </div>

            <div className="p-6 bg-gray-50 flex flex-col gap-6">
              
              {/* Ringkasan Reservasi */}
              <div className="bg-white p-4 rounded border border-gray-200 shadow-sm grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-500 font-bold uppercase block mb-1">ID Reservasi</span>
                  <span className="font-bold text-gray-800">{selectedGuest.id}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-bold uppercase block mb-1">Nama Tamu / Kapasitas</span>
                  <span className="font-bold text-gray-800">{selectedGuest.guestName} <span className="text-gray-500 font-normal">({selectedGuest.pax})</span></span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-bold uppercase block mb-1">Kamar Dialokasikan</span>
                  <span className="font-bold text-[#007bff]">{selectedGuest.room}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-bold uppercase block mb-1">Status Pembayaran</span>
                  <span className={`font-bold ${selectedGuest.payment === 'Lunas' ? 'text-green-600' : 'text-red-600 flex items-center gap-1'}`}>
                    {selectedGuest.payment} {selectedGuest.payment !== 'Lunas' && <span className="text-xs font-normal text-gray-500">(Tagih di Meja)</span>}
                  </span>
                </div>
              </div>

              {/* Formulir Validasi Syariah */}
              <div className="bg-white p-5 rounded border-2 border-emerald-500 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
                
                <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                  <FiFileText className="text-lg" /> Validasi Dokumen Syariah
                </h4>
                
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Sesuai prosedur operasional, Resepsionis <strong>WAJIB</strong> memeriksa dokumen identitas tamu pasangan yang akan menginap dalam satu kamar.
                </p>

                <label className="flex items-start gap-3 cursor-pointer group bg-emerald-50 p-3 rounded-lg border border-emerald-100 hover:border-emerald-300 transition-colors">
                  <div className="relative flex items-center justify-center w-6 h-6 flex-shrink-0 mt-0.5">
                    <input 
                      type="checkbox" 
                      className="peer appearance-none w-5 h-5 border-2 border-emerald-500 rounded checked:bg-emerald-500 transition-colors cursor-pointer"
                      checked={syariahValidated}
                      onChange={() => setSyariahValidated(!syariahValidated)}
                    />
                    <FiCheckCircle className="absolute text-white text-sm opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                  <span className="text-sm text-emerald-900 font-medium">
                    Saya telah memeriksa dan memvalidasi Buku Nikah / KTP beralamat sama milik tamu ini. (Dokumen Sah)
                  </span>
                </label>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-white flex justify-end gap-3">
              <button 
                onClick={() => setSelectedGuest(null)}
                className="px-4 py-2 bg-gray-100 border border-gray-300 text-gray-700 rounded hover:bg-gray-200 text-sm font-medium transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={handleCheckIn}
                className="px-6 py-2 bg-[#28a745] hover:bg-[#218838] text-white rounded shadow-sm text-sm font-bold flex items-center gap-2 transition-colors"
              >
                <FiUserCheck /> Konfirmasi & Check-In
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default FrontDesk;