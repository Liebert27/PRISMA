<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    /**
     * Menampilkan semua reservasi (Untuk Admin / Resepsionis / Owner)
     */
    public function index()
    {
        // Mengambil semua reservasi beserta data user, kamar, dan transaksi terkait
        $reservations = Reservation::with(['user', 'room', 'transactions'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reservations
        ]);
    }

    /**
     * Membuat reservasi baru (Saat Tamu melakukan booking/checkout)
     */
    public function store(Request $request)
    {
        // 1. Validasi input dari frontend
        $validatedData = $request->validate([
            'user_id' => 'required|exists:users,id',
            'room_id' => 'required|exists:rooms,id',
            'check_in_date' => 'required|date|after_or_equal:today',
            'check_out_date' => 'required|date|after:check_in_date',
            'total_price' => 'required|numeric|min:0',
            'status' => 'sometimes|in:Pending,Confirmed,Checked_In,Checked_Out,Cancelled'
        ]);

        // 2. Opsional: Cek apakah kamar tersedia pada tanggal tersebut
        $isBooked = Reservation::where('room_id', $validatedData['room_id'])
            ->where('status', '!=', 'Cancelled')
            ->where(function ($query) use ($validatedData) {
                $query->whereBetween('check_in_date', [$validatedData['check_in_date'], $validatedData['check_out_date']])
                      ->orWhereBetween('check_out_date', [$validatedData['check_in_date'], $validatedData['check_out_date']]);
            })->exists();

        if ($isBooked) {
            return response()->json([
                'success' => false,
                'message' => 'Kamar tidak tersedia pada tanggal yang dipilih.'
            ], 422);
        }

        // 3. Simpan data reservasi
        $reservation = Reservation::create($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Reservasi berhasil dibuat',
            'data' => $reservation
        ], 201);
    }

    /**
     * Menampilkan detail satu reservasi spesifik (Misal untuk cetak nota/detail riwayat)
     */
    public function show(string $id)
    {
        $reservation = Reservation::with(['user', 'room', 'transactions'])->find($id);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservasi tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $reservation
        ]);
    }

    /**
     * Mengubah status atau data reservasi (Untuk Front Desk / Proses Check-in & Check-out)
     */
    public function update(Request $request, string $id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservasi tidak ditemukan'
            ], 404);
        }

        // Validasi pembaruan data/status
        $validatedData = $request->validate([
            'status' => 'required|in:Pending,Confirmed,Checked_In,Checked_Out,Cancelled',
            'room_id' => 'sometimes|exists:rooms,id',
            'check_in_date' => 'sometimes|date',
            'check_out_date' => 'sometimes|date|after:check_in_date',
        ]);

        $reservation->update($validatedData);

        // Sinkronisasi otomatis: Jika tamu check-in atau check-out, ubah status kamarnya juga
        if (isset($validatedData['status'])) {
            $room = Room::find($reservation->room_id);
            if ($room) {
                if ($validatedData['status'] === 'Checked_In') {
                    $room->update(['status' => 'Terisi']); // Sesuaikan dengan enum status di tabel rooms Anda
                } elseif ($validatedData['status'] === 'Checked_Out') {
                    $room->update(['status' => 'Kotor']); // Kamar menjadi kotor setelah check-out (siap dibersihkan housekeeping)
                }
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Status reservasi berhasil diperbarui',
            'data' => $reservation
        ]);
    }

    /**
     * Membatalkan/Menghapus reservasi
     */
    public function destroy(string $id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservasi tidak ditemukan'
            ], 404);
        }

        // Mengubah status menjadi Cancelled lebih aman daripada menghapus permanen (soft delete/status update)
        $reservation->update(['status' => 'Cancelled']);

        return response()->json([
            'success' => true,
            'message' => 'Reservasi berhasil dibatalkan'
        ]);
    }

    /**
     * Mengambil riwayat reservasi berdasarkan User ID (Untuk halaman History.jsx Tamu)
     */
    public function getUserHistory(string $userId)
    {
        $history = Reservation::with(['room', 'transactions'])
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $history
        ]);
    }

    public function processAction(Request $request, $id)
    {
        $request->validate(['action' => 'required|string']);
        
        $reservation = \App\Models\Reservation::find($id);
        if (!$reservation) {
            return response()->json(['success' => false, 'message' => 'Reservasi tidak ditemukan.'], 404);
        }

        $room = \App\Models\Room::find($reservation->room_id);

        try {
            if ($request->action === 'Check-in') {
                $reservation->status = 'Checked-in'; // Pastikan 'Checked-in' ada di ENUM database Anda
                if ($room) {
                    $room->status = 'Penuh';
                    $room->save();
                }
            } else if ($request->action === 'Check-out') {
                $reservation->status = 'Completed'; // Pastikan 'Completed' ada di ENUM database Anda
                if ($room) {
                    $room->status = 'Kotor'; // Mengirim sinyal ke Housekeeping
                    $room->save();
                }
            }
            $reservation->save();

            return response()->json([
                'success' => true, 
                'message' => "Proses $request->action berhasil. Status kamar telah diupdate."
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal memproses. Cek ENUM status di database: ' . $e->getMessage()
            ], 500);
        }
    }
}