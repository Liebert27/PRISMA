import React, { useState, useEffect } from 'react';
import { FiTrendingUp, FiDownload, FiCalendar, FiFilter, FiCheckCircle, FiGrid } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const LaporanHotel = () => {
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const currentDay = today.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(firstDay);
  const [endDate, setEndDate] = useState(currentDay);
  
  const [reportData, setReportData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReport = async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/reports/omzet?start_date=${startDate}&end_date=${endDate}`);
      if (response.data && response.data.success) {
        setReportData(response.data.data);
      } else {
        setReportData([]);
      }
    } catch (error) {
      console.error("Gagal mengambil laporan hotel:", error);
      setReportData([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate]); 

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  const totalOmzet = reportData.reduce((sum, item) => sum + (Number(item.revenue) || 0), 0);
  const totalReservasi = reportData.reduce((sum, item) => sum + (Number(item.totalBooking) || 0), 0);
  const totalSelesai = reportData.reduce((sum, item) => sum + (Number(item.completed) || 0), 0);
  const totalBatal = reportData.reduce((sum, item) => sum + (Number(item.canceled) || 0), 0);

  // --- FUNGSI EXPORT KE PDF ---
  const handleExport = () => {
    if (reportData.length === 0) {
      alert("Tidak ada data untuk di-export.");
      return;
    }

    // Membuka jendela baru khusus untuk mencetak PDF
    const printWindow = window.open('', '_blank');
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Laporan Omzet Hotel</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 30px; color: #333; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #0a2e1f; padding-bottom: 15px; }
          .header h1 { color: #0a2e1f; margin: 0; font-size: 28px; text-transform: uppercase; letter-spacing: 2px; }
          .header p { color: #666; margin: 5px 0 0 0; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: center; }
          th { background-color: #f8f9fa; color: #0a2e1f; font-weight: bold; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
          .right { text-align: right; }
          .total-row { font-weight: bold; background-color: #0a2e1f; color: white; }
          .total-row td { border-color: #0a2e1f; }
          .text-red { color: #dc2626; }
          .text-green { color: #16a34a; }
          @media print {
            body { -webkit-print-color-adjust: exact; padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>BAARAKA HOTEL</h1>
          <p>Laporan Rekapitulasi Omzet & Reservasi</p>
          <p><strong>Periode:</strong> ${startDate} s/d ${endDate}</p>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Pemesanan Masuk</th>
              <th>Selesai (Check-out)</th>
              <th>Batal / Refund</th>
              <th class="right">Omzet Bersih (Rp)</th>
            </tr>
          </thead>
          <tbody>
            ${reportData.map(d => `
              <tr>
                <td><strong>${d.date}</strong></td>
                <td>${d.totalBooking}</td>
                <td class="text-green">${d.completed}</td>
                <td class="${d.canceled > 0 ? 'text-red' : ''}">${d.canceled}</td>
                <td class="right"><strong>${formatRp(d.revenue)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr class="total-row">
              <td>TOTAL KALKULASI</td>
              <td>${totalReservasi}</td>
              <td>${totalSelesai}</td>
              <td>${totalBatal}</td>
              <td class="right">${formatRp(totalOmzet)}</td>
            </tr>
          </tfoot>
        </table>
        
        <div style="margin-top: 50px; text-align: right; font-size: 14px;">
          <p>Dicetak pada: ${new Date().toLocaleString('id-ID')}</p>
          <p style="margin-top: 60px;"><strong>( Manajemen Baaraka Hotel )</strong></p>
        </div>

        <script>
          // Perintah untuk otomatis membuka pop-up Print PDF
          window.onload = function() {
            setTimeout(function() {
              window.print();
              window.close();
            }, 250);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="pb-12 font-inter animate-[fadeIn_0.3s_ease-out]">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2 mb-1 font-ivy">
            <FiTrendingUp className="text-amber-500" /> Laporan Omzet Hotel
          </h1>
          <p className="text-sm text-slate-500">Pantau statistik pemesanan dan ringkasan pendapatan finansial.</p>
        </div>
        <ol className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 md:mt-0">
          <li><Link to="/owner" className="text-amber-500 hover:text-slate-800 transition-colors">Dashboard</Link></li>
          <li>/</li>
          <li className="text-slate-500">Laporan Hotel</li>
        </ol>
      </div>

      {/* --- FILTER & EXPORT BAR --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 p-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          
          {/* Input Tanggal Mulai & Selesai */}
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 w-full md:w-auto transition-colors hover:border-amber-300">
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-transparent border-none text-sm font-bold text-slate-700 focus:outline-none cursor-pointer w-full"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-transparent border-none text-sm font-bold text-slate-700 focus:outline-none cursor-pointer w-full"
            />
          </div>

          <button className="w-full md:w-auto bg-slate-50 border border-slate-200 text-slate-500 p-3 rounded-xl hover:bg-slate-100 hover:text-slate-700 transition-colors shadow-sm">
            <FiFilter className="mx-auto" />
          </button>
        </div>

        <button 
          onClick={handleExport}
          className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
        >
          <FiDownload className="text-lg" /> Export Laporan (PDF)
        </button>
      </div>

      {/* --- RINGKASAN DATA (SUMMARY CARDS) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#1e293b] rounded-[1.5rem] p-6 shadow-lg shadow-slate-800/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Omzet</p>
            <h3 className="text-3xl font-black text-amber-400 tracking-tight">
              {isLoading ? '...' : formatRp(totalOmzet)}
            </h3>
          </div>
          <div className="absolute bottom-6 right-6 text-white/10 text-5xl z-0 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
            <FiTrendingUp />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Reservasi</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">
              {isLoading ? '-' : totalReservasi} <span className="text-sm font-medium text-slate-400">Kamar</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 text-2xl group-hover:bg-amber-50 group-hover:text-amber-500 transition-colors">
            <FiGrid />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-sm flex justify-between items-center group hover:shadow-md transition-shadow">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Selesai (Check-out)</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">
              {isLoading ? '-' : totalSelesai} <span className="text-sm font-medium text-slate-400">Tamu</span>
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 text-2xl">
            <FiCheckCircle />
          </div>
        </div>
      </div>

      {/* --- TABEL LAPORAN --- */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Rincian Harian Laporan</h3>
        </div>
        <div className="overflow-x-auto p-0">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white text-slate-400 text-[11px] uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-5 font-bold">Tanggal</th>
                <th className="px-6 py-5 font-bold text-center">Pemesanan Masuk</th>
                <th className="px-6 py-5 font-bold text-center">Selesai</th>
                <th className="px-6 py-5 font-bold text-center">Batal / Refund</th>
                <th className="px-6 py-5 font-bold text-right">Omzet Bersih</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600 divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-slate-500 text-sm font-medium">Menyusun laporan keuangan...</p>
                  </td>
                </tr>
              ) : reportData.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-slate-500 font-medium">
                    Tidak ada data transaksi pada rentang tanggal ini.
                  </td>
                </tr>
              ) : (
                reportData.map((data, index) => (
                  <tr key={index} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-700">{data.date}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg font-bold">{data.totalBooking}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-emerald-600 font-bold">{data.completed}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`font-bold ${data.canceled > 0 ? 'text-rose-500' : 'text-slate-300'}`}>{data.canceled}</span>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-slate-800 tracking-tight group-hover:text-amber-500 transition-colors">
                      {formatRp(data.revenue)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {!isLoading && reportData.length > 0 && (
              <tfoot className="bg-[#1e293b] text-white">
                <tr>
                  <td className="px-6 py-5 font-bold uppercase tracking-widest text-xs">Total Kalkulasi</td>
                  <td className="px-6 py-5 text-center font-bold text-lg">{totalReservasi}</td>
                  <td className="px-6 py-5 text-center font-bold text-emerald-400 text-lg">{totalSelesai}</td>
                  <td className="px-6 py-5 text-center font-bold text-rose-400 text-lg">{totalBatal}</td>
                  <td className="px-6 py-5 text-right font-black text-amber-400 text-2xl tracking-tight">{formatRp(totalOmzet)}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};

export default LaporanHotel;