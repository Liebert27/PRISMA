<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;
use App\Models\Transaction;
use Carbon\Carbon;

class ReportController extends Controller
{
    public function omzet(Request $request)
    {
        try {
            // Ambil rentang tanggal dari request
            $startDate = $request->query('start_date', Carbon::now()->startOfMonth()->format('Y-m-d'));
            $endDate = $request->query('end_date', Carbon::now()->format('Y-m-d'));

            // 1. Ambil reservasi di rentang tanggal
            $reservations = Reservation::whereDate('created_at', '>=', $startDate)
                ->whereDate('created_at', '<=', $endDate)
                ->get();

            // 2. Ambil transaksi (Hanya Pemasukan / Income) di rentang tanggal
            $transactions = Transaction::whereDate('transaction_date', '>=', $startDate)
                ->whereDate('transaction_date', '<=', $endDate)
                ->where('transaction_type', 'Income')
                ->get();

            $reportData = [];

            // 3. Loop per hari untuk menggabungkan data
            $currentDate = Carbon::parse($startDate);
            $lastDate = Carbon::parse($endDate);

            while ($currentDate->lte($lastDate)) {
                $dateStr = $currentDate->format('Y-m-d');

                // Gunakan Carbon::parse untuk menghindari error jika format tanggal di database tidak standar
                $dailyReservations = $reservations->filter(function($item) use ($dateStr) {
                    if (!$item->created_at) return false;
                    return Carbon::parse($item->created_at)->format('Y-m-d') === $dateStr;
                });

                $dailyTransactions = $transactions->filter(function($item) use ($dateStr) {
                    if (!$item->transaction_date) return false;
                    return Carbon::parse($item->transaction_date)->format('Y-m-d') === $dateStr;
                });

                $totalBooking = $dailyReservations->count();
                // Mengakomodasi ejaan Checked_Out, Checked-Out, atau Completed
                $completed = $dailyReservations->whereIn('status', ['Completed', 'Checked_Out', 'Checked-Out'])->count();
                $canceled = $dailyReservations->whereIn('status', ['Cancelled', 'Canceled'])->count();
                $revenue = $dailyTransactions->sum('amount');

                // Masukkan ke laporan jika hari tersebut ada aktivitas
                if ($totalBooking > 0 || $revenue > 0 || $canceled > 0) {
                    $reportData[] = [
                        'date' => $dateStr,
                        'totalBooking' => $totalBooking,
                        'completed' => $completed,
                        'canceled' => $canceled,
                        'revenue' => $revenue
                    ];
                }

                $currentDate->addDay();
            }

            // Balik urutan agar tanggal paling baru berada di atas
            $reportData = array_reverse($reportData);

            return response()->json([
                'success' => true,
                'data' => $reportData
            ]);

        } catch (\Exception $e) {
            // Mode Debug: Tangkap error agar tidak menjadi halaman kosong diam-diam
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan sistem (Backend): ' . $e->getMessage()
            ], 500);
        }
    }
}