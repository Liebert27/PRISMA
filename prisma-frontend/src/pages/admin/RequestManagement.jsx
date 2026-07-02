import React, { useState } from 'react';
import { FiRefreshCcw, FiXCircle, FiEye, FiCheck, FiX, FiAlertTriangle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const RequestManagement = () => {
  // Data dummy pengajuan dari tamu
  const [requests, setRequests] = useState([
    {
      id: "REQ-001",
      reservationId: "INV-20260512-001",
      guestName: "Budi Santoso",
      type: "Reschedule",
      requestDate: "10 Mei 2026",
      oldDate: "12 - 13 Mei 2026",
      newDate: "18 - 19 Mei 2026",
      reason: "Ada jadwal meeting mendadak yang tidak bisa ditinggalkan.",
      status: "Pending",
      penalty: "Rp 0 (Sesuai Kebijakan > 48 Jam)"
    },
    {
      id: "REQ-002",
      reservationId: "INV-20260515-089",
      guestName: "Andi Wijaya",
      type: "Cancel",
      requestDate: "14 Mei 2026",
      oldDate: "15 - 17 Mei 2026",
      newDate: "-",
      reason: "Acara keluarga batal dilaksanakan.",
      status: "Pending",
      penalty: "Potongan Tarif 1 Malam (Sesuai Kebijakan < 72 Jam)"
    },
    {
      id: "REQ-003",
      reservationId: "INV-20260520-112",
      guestName: "Siti Aminah",
      type: "Cancel",
      requestDate: "05 Mei 2026",
      oldDate: "20 - 22 Mei 2026",
      newDate: "-",
      reason: "Salah pilih tanggal saat pemesanan awal.",
      status: "Approved",
      penalty: "Refund Penuh (Potongan Admin 2%)"
    }
  ]);

  const [selectedRequest, setSelectedRequest] = useState(null);

  const getTypeBadge = (type) => {
    return type === 'Reschedule' 
      ? <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-max"><FiRefreshCcw /> RESCHEDULE</span>
      : <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-max"><FiXCircle /> CANCEL</span>;
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-400 text-yellow-900';
      case 'Approved': return 'bg-green-500 text-white';
      case 'Rejected': return 'bg-gray-500 text-white';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleProcessRequest = (status) => {
    alert(`Pengajuan ${selectedRequest.id} berhasil di-${status.toUpperCase()}!`);
    setSelectedRequest(null);
  };

  return (
    <>
      {/* Content Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h1 className="text-2xl font-normal text-gray-800 m-0">Validasi Pengajuan Tamu</h1>
        <ol className="flex items-center gap-2 text-sm text-gray-500 mt-2 md:mt-0">
          <li><Link to="/admin" className="text-blue-600 hover:underline">Dashboard</Link></li>
          <li>/</li>
          <li className="text-gray-500">Pengajuan</li>
        </ol>
      </div>

      {/* Main Card (Warning color at the top because it needs attention) */}
      <div className="bg-white rounded shadow-sm border-t-4 border-[#ffc107]">
        <div className="px-4 py-4 border-b border-gray-200">
          <h3 className="font-medium text-gray-700">Daftar Request (Reschedule & Cancel)</h3>
        </div>

        {/* Table Area */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 text-gray-700 text-sm border-b border-gray-200">
                <th className="px-4 py-3 font-semibold">ID Pengajuan</th>
                <th className="px-4 py-3 font-semibold">Tamu & Reservasi</th>
                <th className="px-4 py-3 font-semibold">Jenis</th>
                <th className="px-4 py-3 font-semibold">Tgl Diajukan</th>
                <th className="px-4 py-3 font-semibold text-center">Status</th>
                <th className="px-4 py-3 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600">
              {requests.map((req, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-gray-800">{req.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-[#007bff]">{req.guestName}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{req.reservationId}</div>
                  </td>
                  <td className="px-4 py-3">{getTypeBadge(req.type)}</td>
                  <td className="px-4 py-3">{req.requestDate}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${getStatusBadge(req.status)}`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button 
                      onClick={() => setSelectedRequest(req)}
                      className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded transition-colors text-xs font-bold border border-blue-200 hover:border-blue-600 flex items-center gap-2 mx-auto"
                    >
                      <FiEye /> Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODAL REVIEW PENGAJUAN --- */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedRequest(null)}></div>

          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative z-10 animate-[fadeIn_0.2s_ease-out] flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                Detail Pengajuan {getTypeBadge(selectedRequest.type)}
              </h2>
              <button onClick={() => setSelectedRequest(null)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                <FiX className="text-2xl" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-6">
              
              {/* Info Tamu */}
              <div className="flex justify-between bg-blue-50/50 p-4 rounded border border-blue-100">
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold mb-1">Nama Tamu</div>
                  <div className="font-bold text-gray-800">{selectedRequest.guestName}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 uppercase font-bold mb-1">ID Reservasi</div>
                  <div className="font-bold text-[#007bff]">{selectedRequest.reservationId}</div>
                </div>
              </div>

              {/* Rincian Perubahan */}
              <div>
                <h4 className="font-bold text-gray-800 mb-3 text-sm border-b pb-2">Rincian Waktu Menginap</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded border border-gray-200">
                    <span className="text-xs text-gray-500 block mb-1">Jadwal Lama</span>
                    <span className="font-medium text-gray-700 line-through decoration-red-500">{selectedRequest.oldDate}</span>
                  </div>
                  <div className="bg-green-50 p-3 rounded border border-green-200">
                    <span className="text-xs text-green-700 block mb-1">Jadwal Baru (Request)</span>
                    <span className="font-bold text-green-800">{selectedRequest.newDate === '-' ? 'BATAL (CANCEL)' : selectedRequest.newDate}</span>
                  </div>
                </div>
              </div>

              {/* Alasan & Sistem Penalti */}
              <div>
                <h4 className="font-bold text-gray-800 mb-3 text-sm border-b pb-2">Alasan & Ketentuan Sistem</h4>
                <div className="mb-4">
                  <span className="text-xs text-gray-500 block mb-1">Alasan Tamu:</span>
                  <p className="text-sm text-gray-700 italic bg-gray-50 p-3 rounded border border-gray-200">"{selectedRequest.reason}"</p>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded border border-yellow-200 flex gap-3 items-start">
                  <FiAlertTriangle className="text-yellow-600 text-xl flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-yellow-800 block mb-1">Analisis Sistem (Kebijakan Hotel)</span>
                    <span className="text-sm text-yellow-900">{selectedRequest.penalty}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer Modal: Tombol Aksi */}
            {selectedRequest.status === 'Pending' ? (
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
                <button 
                  onClick={() => handleProcessRequest('ditolak')}
                  className="px-4 py-2 bg-white border border-red-500 text-red-500 hover:bg-red-50 rounded text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <FiXCircle /> Tolak Pengajuan
                </button>
                <button 
                  onClick={() => handleProcessRequest('disetujui')}
                  className="px-6 py-2 bg-[#28a745] hover:bg-[#218838] text-white rounded shadow-sm text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <FiCheck /> Setujui Pengajuan
                </button>
              </div>
            ) : (
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
                <button 
                  onClick={() => setSelectedRequest(null)}
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded text-sm font-bold transition-colors"
                >
                  Tutup
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default RequestManagement;