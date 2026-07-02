import React from 'react';
import { FiShield, FiFileText, FiRefreshCcw, FiXCircle, FiClock, FiStar } from 'react-icons/fi';

const Terms = () => {
  const policies = [
    {
      id: "syariah",
      icon: <FiShield className="text-3xl text-[#c9a255]" />,
      title: "Ketentuan Hotel Syariah",
      content: (
        <ul className="list-none space-y-4 text-gray-600 leading-relaxed text-[15px]">
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pasangan yang menginap dalam satu kamar <strong>wajib</strong> menunjukkan bukti sah pernikahan berupa Buku Nikah, identitas KTP dengan alamat yang sama, atau foto pernikahan saat proses check-in.</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pihak hotel berhak menolak tamu yang tidak dapat menunjukkan bukti identitas pernikahan yang sah tanpa kewajiban pengembalian dana (non-refundable).</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Dilarang keras membawa minuman keras, obat-obatan terlarang, senjata tajam, dan hewan peliharaan ke dalam area hotel.</span>
          </li>
        </ul>
      )
    },
    {
      id: "reservation",
      icon: <FiFileText className="text-3xl text-[#c9a255]" />,
      title: "Prosedur Reservasi & Check-in",
      content: (
        <ul className="list-none space-y-4 text-gray-600 leading-relaxed text-[15px]">
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Waktu standar <strong>Check-in adalah pukul 14:00 WIB</strong> dan <strong>Check-out maksimal pukul 12:00 WIB</strong>.</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Permintaan check-in lebih awal (early check-in) atau check-out lebih lambat (late check-out) bergantung pada ketersediaan kamar dan dapat dikenakan biaya tambahan.</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Tamu wajib menunjukkan kartu identitas resmi (KTP/Paspor) yang masih berlaku sesuai dengan nama pemesan pada e-voucher saat kedatangan.</span>
          </li>
        </ul>
      )
    },
    {
      id: "reschedule",
      icon: <FiRefreshCcw className="text-3xl text-[#c9a255]" />,
      title: "Kebijakan Perubahan Jadwal (Reschedule)",
      content: (
        <ul className="list-none space-y-4 text-gray-600 leading-relaxed text-[15px]">
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Perubahan jadwal menginap dapat dilakukan maksimal <strong>48 jam sebelum</strong> waktu check-in (berdasarkan waktu lokal hotel).</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Perubahan jadwal tidak dikenakan biaya penalti, namun tamu wajib membayar selisih harga kamar jika tarif pada tanggal baru lebih tinggi.</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pengajuan reschedule hanya dapat dilakukan satu kali per ID Reservasi melalui menu "Pesanan Saya".</span>
          </li>
        </ul>
      )
    },
    {
      id: "cancellation",
      icon: <FiXCircle className="text-3xl text-[#c9a255]" />,
      title: "Kebijakan Pembatalan (Cancellation)",
      content: (
        <ul className="list-none space-y-4 text-gray-600 leading-relaxed text-[15px]">
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pembatalan yang dilakukan lebih dari <strong>72 jam sebelum</strong> tanggal check-in akan mendapatkan pengembalian dana penuh (potongan biaya admin bank 2%).</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pembatalan yang dilakukan dalam kurun waktu <strong>24 - 72 jam sebelum</strong> check-in akan dikenakan biaya penalti sebesar tarif 1 malam pertama.</span>
          </li>
          <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a255] mt-2 flex-shrink-0"></div>
            <span>Pembatalan yang dilakukan kurang dari 24 jam atau tamu tidak hadir (No-Show) akan menghanguskan seluruh dana yang telah dibayarkan (100% penalti).</span>
          </li>
        </ul>
      )
    }
  ];

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-32 font-inter selection:bg-[#c9a255] selection:text-white">
      
      {/* 1. Header Section */}
      <div className="bg-[#0a2e1f] pt-28 pb-32 px-4 text-center relative overflow-hidden rounded-b-[3rem] shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#c9a255]/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
            <span className="text-[#c9a255] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <FiStar /> Syarat & Ketentuan
            </span>
            <div className="h-[1px] w-8 bg-[#c9a255]/50"></div>
          </div>
          <h1 className="font-ivy text-5xl md:text-6xl text-white leading-tight mb-6">
            Aturan & Kebijakan
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-inter leading-relaxed">
            Komitmen kami untuk memberikan pelayanan yang transparan, aman, dan sesuai dengan prinsip-prinsip syariah bagi seluruh tamu hotel.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-20 flex flex-col gap-8">
        
        {/* Info Pembaruan (Overlapping Header) */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-4 items-center">
            <div className="bg-[#F8F5F0] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <FiClock className="text-[#c9a255] text-xl" />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Kebijakan ini berlaku untuk semua reservasi langsung.<br/>
              <span className="text-[11px] text-gray-400 uppercase tracking-widest">Terakhir diperbarui: 12 Mei 2026</span>
            </p>
          </div>
        </div>

        {/* Daftar Kebijakan */}
        <div className="flex flex-col gap-8 mt-4">
          {policies.map((policy) => (
            <div key={policy.id} id={policy.id} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] transition-shadow duration-500 border border-gray-100 p-8 md:p-12 scroll-mt-32 relative overflow-hidden group">
              
              {/* Dekorasi Air Terjun Emas Halus di Kanan Atas */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#c9a255]/5 rounded-full blur-2xl group-hover:bg-[#c9a255]/10 transition-colors"></div>

              <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                <div className="bg-[#F8F5F0] w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-200">
                  {policy.icon}
                </div>
                <div>
                  <h2 className="font-ivy text-3xl text-[#0a2e1f] mb-6">{policy.title}</h2>
                  {policy.content}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Terms;