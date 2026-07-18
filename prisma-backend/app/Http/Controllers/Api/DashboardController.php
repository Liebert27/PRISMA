<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Room;
use App\Models\Reservation;
use Carbon\Carbon;
use Illuminate\Support\Facades\Schema;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            $today = Carbon::today();

            // ==========================================
            // 1. DATA KAMAR (DIPERBARUI)
            // ==========================================
            // Menggunakan count() karena 1 baris di tabel = 1 kamar fisik
            $totalKamar = Room::count() ?: 1; 
            
            $kamarTersedia = Room::where('status', 'Tersedia')->count();
            $kamarPenuh = Room::where('status', 'Penuh')->count();
            $kamarKotor = Room::where('status', 'Kotor')->count();
            $kamarPerbaikan = Room::where('status', 'Perbaikan')->count();

            $occupancyRate = round(($kamarPenuh / $totalKamar) * 100);

            $roomStatusData = [
                [ 'name' => 'Terisi (Occupied)', 'value' => (int)$kamarPenuh, 'color' => '#0a2e1f' ],
                [ 'name' => 'Siap (Ready)', 'value' => (int)$kamarTersedia, 'color' => '#c9a255' ],
                [ 'name' => 'Dibersihkan', 'value' => (int)$kamarKotor, 'color' => '#f59e0b' ],
                [ 'name' => 'Perbaikan', 'value' => (int)$kamarPerbaikan, 'color' => '#ef4444' ],
            ];

            // ==========================================
            // 2. DATA RESERVASI (Sesuai Skema Database)
            // ==========================================
            $todayCheckIns = [];
            $todayCheckOuts = [];
            $kedatanganHariIni = 0;
            $keberangkatanHariIni = 0;
            
            if (Schema::hasTable('reservations')) {
                
                $checkIns = Reservation::whereDate('check_in_date', $today)
                                       ->whereIn('status', ['Pending', 'Confirmed'])
                                       ->with(['room', 'user']) 
                                       ->get();
                $kedatanganHariIni = $checkIns->count();
                
                foreach($checkIns as $res) {
                    $todayCheckIns[] = [
                        'raw_id' => $res->id,
                        'id' => 'INV-'.$res->id,
                        'name' => $res->user ? $res->user->name : 'Tamu', 
                        // Menampilkan Nomor Kamar dan Nama Kamar sekaligus
                        'room' => $res->room ? ($res->room->room_number . ' - ' . $res->room->name) : 'Belum Dialokasikan',
                        'time' => '14:00 WIB'
                    ];
                }

                $checkOuts = Reservation::whereDate('check_out_date', $today)
                                        ->where('status', 'Confirmed') 
                                        ->with(['room', 'user'])
                                        ->get();
                $keberangkatanHariIni = $checkOuts->count();

                foreach($checkOuts as $res) {
                    $todayCheckOuts[] = [
                        'raw_id' => $res->id,
                        'id' => 'INV-'.$res->id,
                        'name' => $res->user ? $res->user->name : 'Tamu',
                        // Menampilkan Nomor Kamar dan Nama Kamar sekaligus
                        'room' => $res->room ? ($res->room->room_number . ' - ' . $res->room->name) : 'Kamar',
                        'time' => '12:00 WIB'
                    ];
                }
            }

            // ==========================================
            // 3. GRAFIK TREN RESERVASI (Dummy Dinamis)
            // ==========================================
            $weeklyBookings = [];
            for ($i = 6; $i >= 0; $i--) {
                $date = Carbon::today()->subDays($i);
                $dayName = $date->translatedFormat('D'); 
                
                $count = rand(5, 25); 

                $weeklyBookings[] = [
                    'day' => $dayName,
                    'masuk' => $count
                ];
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'kpi' => [
                        'kedatangan' => $kedatanganHariIni,
                        'keberangkatan' => $keberangkatanHariIni,
                        'in_house' => $kamarPenuh,
                        'occupancy' => $occupancyRate,
                        'total_kamar' => $totalKamar
                    ],
                    'charts' => [
                        'room_status' => $roomStatusData,
                        'weekly_trend' => $weeklyBookings
                    ],
                    'queues' => [
                        'check_ins' => $todayCheckIns,
                        'check_outs' => $todayCheckOuts
                    ]
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal memuat data dasbor: ' . $e->getMessage(),
                'line' => $e->getLine()
            ], 500);
        }
    }
}