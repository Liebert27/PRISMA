import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiDollarSign, FiTrendingUp, FiTrendingDown, FiActivity, 
  FiPieChart, FiArrowUpRight, FiArrowDownLeft, FiArrowRight 
} from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import api from '../../api/axios'; 

const AccountingDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  // State untuk menyimpan data yang sudah diolah
  const [metrics, setMetrics] = useState({ income: 0, expense: 0, net: 0 });
  const [chartData, setChartData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    const fetchFinancialData = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/transactions');
        const rawData = response.data.data || response.data;

        if (Array.isArray(rawData)) {
          processData(rawData);
        }
      } catch (error) {
        console.error("Gagal mengambil data keuangan:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFinancialData();
  }, []);

  // Fungsi untuk mengolah data mentah dari database menjadi format Dashboard
  const processData = (transactions) => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6); 

    let totalIncome = 0;
    let totalExpense = 0;

    // 1. Siapkan kerangka data grafik (7 Hari ke belakang)
    const chartMap = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
      chartMap[dateStr] = { date: dateStr, income: 0, expense: 0 };
    }

    // 2. Kalkulasi Metrik & Grafik
    transactions.forEach(trx => {
      const trxDate = new Date(trx.created_at || trx.date || trx.transaction_date);
      const amount = Number(trx.amount || trx.total || 0);
      
      // FIX: Amankan pengecekan tipe dengan toLowerCase()
      const typeStr = String(trx.transaction_type || '').toLowerCase();
      const isIncome = typeStr === 'in' || typeStr === 'income' || typeStr === 'pemasukan';
      
      // Jika transaksi terjadi dalam 7 hari terakhir
      if (trxDate >= sevenDaysAgo && trxDate <= today) {
        if (isIncome) totalIncome += amount;
        else totalExpense += amount;

        const dateKey = trxDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
        if (chartMap[dateKey]) {
          if (isIncome) chartMap[dateKey].income += amount;
          else chartMap[dateKey].expense += amount;
        }
      }
    });

    setMetrics({
      income: totalIncome,
      expense: totalExpense,
      net: totalIncome - totalExpense
    });
    
    setChartData(Object.values(chartMap));

    // 3. Ambil 5 aktivitas terbaru
    const sortedActivities = [...transactions]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5)
      .map(trx => {
        // FIX: Amankan pengecekan tipe dengan toLowerCase()
        const typeStr = String(trx.transaction_type || '').toLowerCase();
        const isIncome = typeStr === 'in' || typeStr === 'income' || typeStr === 'pemasukan';

        return {
          time: new Date(trx.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit' }),
          desc: trx.description || trx.keterangan || 'Transaksi Finansial',
          type: isIncome ? 'in' : 'out',
          amount: Number(trx.amount || trx.total || 0)
        };
      });

    setRecentActivities(sortedActivities);
  };

  const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
  };

  // Custom Tooltip Grafik
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-100 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.1)] rounded-2xl text-sm font-inter">
          <p className="font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">{label}</p>
          <div className="flex flex-col gap-2">
            <p className="text-emerald-600 font-bold flex justify-between gap-4">
              <span>Pemasukan:</span> <span>{formatRp(payload[0]?.value)}</span>
            </p>
            <p className="text-rose-500 font-bold flex justify-between gap-4">
              <span>Pengeluaran:</span> <span>{formatRp(payload[1]?.value)}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <div className="w-10 h-10 border-4 border-[#c9a255] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-bold text-sm">Menghitung kalkulasi finansial...</p>
      </div>
    );
  }

  return (
    <div className="pb-12 font-inter animate-[fadeIn_0.3s_ease-out]">
      {/* --- CONTENT HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0a2e1f] tracking-tight flex items-center gap-2 mb-1">
            <FiPieChart className="text-[#c9a255]" /> Dashboard Keuangan
          </h1>
          <p className="text-sm text-gray-500">Ringkasan arus kas, metrik pendapatan, dan aktivitas finansial hotel.</p>
        </div>
      </div>

      {/* --- WIDGET RINGKASAN (Metrics) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        
        {/* Pemasukan Card */}
        <div className="bg-white rounded-[1.5rem] shadow-sm p-6 border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-1">Pemasukan (7 Hari)</p>
            <h3 className="text-3xl font-black text-gray-800 tracking-tight">{formatRp(metrics.income)}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/30 relative z-10 group-hover:-translate-y-1 transition-transform">
            <FiTrendingUp />
          </div>
        </div>
        
        {/* Pengeluaran Card */}
        <div className="bg-white rounded-[1.5rem] shadow-sm p-6 border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-1">Pengeluaran (7 Hari)</p>
            <h3 className="text-3xl font-black text-gray-800 tracking-tight">{formatRp(metrics.expense)}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-rose-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-rose-500/30 relative z-10 group-hover:-translate-y-1 transition-transform">
            <FiTrendingDown />
          </div>
        </div>
        
        {/* Saldo Bersih Card */}
        <div className="bg-white rounded-[1.5rem] shadow-sm p-6 border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-[100%] z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-1">Saldo Bersih (Net)</p>
            <h3 className={`text-3xl font-black tracking-tight ${metrics.net < 0 ? 'text-rose-600' : 'text-blue-600'}`}>
              {formatRp(metrics.net)}
            </h3>
          </div>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg relative z-10 group-hover:-translate-y-1 transition-transform ${metrics.net < 0 ? 'bg-rose-600 shadow-rose-600/30' : 'bg-blue-600 shadow-blue-600/30'}`}>
            <FiDollarSign />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* --- KOLOM KIRI: GRAFIK ARUS KAS --- */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 text-base">
              <FiActivity className="text-blue-500" /> Grafik Arus Kas (7 Hari Terakhir)
            </h3>
            <div className="flex gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-gray-500"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Pemasukan</span>
              <span className="flex items-center gap-1.5 text-gray-500"><span className="w-3 h-3 rounded-full bg-rose-500"></span> Pengeluaran</span>
            </div>
          </div>

          <div className="flex-1 min-h-[300px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 600}} tickFormatter={(value) => `${value / 1000000}M`} width={40} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 2, strokeDasharray: '5 5' }} />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" activeDot={{ r: 6, strokeWidth: 0 }} />
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" activeDot={{ r: 6, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- KOLOM KANAN: AKTIVITAS TERAKHIR --- */}
        <div className="lg:col-span-1 bg-white rounded-[2rem] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-bold text-gray-800 text-base">Aktivitas Transaksi Terbaru</h3>
          </div>
          
          <div className="p-0 flex-1 overflow-y-auto">
            {recentActivities.length === 0 ? (
              <div className="p-10 text-center text-gray-400 text-sm font-medium">
                Belum ada aktivitas transaksi.
              </div>
            ) : (
              recentActivities.map((act, idx) => (
                <div key={idx} className="p-5 border-b border-gray-50 hover:bg-gray-50 transition-colors flex items-start gap-4 group">
                  <div className={`mt-0.5 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg transition-transform group-hover:scale-110 ${act.type === 'in' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
                    {act.type === 'in' ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">{act.time}</p>
                    <p className="text-sm text-gray-800 font-bold leading-tight mb-1.5 group-hover:text-blue-600 transition-colors line-clamp-2">{act.desc}</p>
                    <p className={`text-sm font-black tracking-tight ${act.type === 'in' ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {act.type === 'in' ? '+' : '-'} {formatRp(act.amount)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="p-4 bg-white border-t border-gray-100">
            <Link to="/accountant/pembukuan" className="flex items-center justify-center gap-2 w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl text-sm font-bold transition-colors group">
              Lihat Seluruh Buku Kas <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AccountingDashboard;