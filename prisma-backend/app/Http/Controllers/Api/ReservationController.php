<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Room;
use App\Models\Transaction; 
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index()
    {
        $reservations = Reservation::with(['user', 'room', 'transactions'])
            ->orderBy('created_at', 'desc')
            ->limit(200) 
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reservations
        ]);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|exists:users,id',
            'room_id' => 'required|exists:rooms,id',
            'check_in_date' => 'required|date|after_or_equal:today',
            'check_out_date' => 'required|date|after:check_in_date',
            'total_price' => 'required|numeric|min:0',
            'status' => 'sometimes|in:Pending,Confirmed,Checked_In,Checked_Out,Cancelled', // Sesuai DB
            'guest_name' => 'sometimes|string',
            'guest_phone' => 'sometimes|string'
        ]);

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

        $reservation = Reservation::create($validatedData);

        if (isset($validatedData['status']) && $validatedData['status'] === 'Confirmed') {
            try {
                Transaction::create([
                    'reservation_id' => $reservation->id,
                    'amount' => $reservation->total_price,
                    'transaction_type' => 'Income', 
                    'description' => 'Pembayaran Reservasi Walk-in/Lunas (INV-' . $reservation->id . ')',
                    'transaction_date' => now(),
                ]);
            } catch (\Exception $e) {
                // MODE DEBUG: Kirim error langsung ke layar!
                return response()->json(['success' => false, 'message' => 'ERROR KAS (STORE): ' . $e->getMessage()], 500);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Reservasi berhasil dibuat',
            'data' => $reservation
        ], 201);
    }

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

    public function update(Request $request, string $id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservasi tidak ditemukan'
            ], 404);
        }

        $validatedData = $request->validate([
            'status' => 'sometimes|required|string', 
            'room_id' => 'sometimes|exists:rooms,id',
            'check_in_date' => 'sometimes|date',
            'check_out_date' => 'sometimes|date|after:check_in_date',
        ]);

        $reservation->update($validatedData);

        if (isset($validatedData['status'])) {
            $room = Room::find($reservation->room_id);
            
            if ($room) {
                if ($validatedData['status'] === 'Checked_In') { 
                    $room->update(['status' => 'Penuh']); 
                } elseif ($validatedData['status'] === 'Checked_Out') { 
                    $room->update(['status' => 'Kotor']); 
                }
            }

            // Pemasukan (Income)
            if ($validatedData['status'] === 'Checked_In' || $validatedData['status'] === 'Confirmed') {
                try {
                    $existingIncome = Transaction::where('reservation_id', $reservation->id)->where('transaction_type', 'Income')->exists();
                    if (!$existingIncome) {
                        Transaction::create([
                            'reservation_id' => $reservation->id,
                            'amount' => $reservation->total_price,
                            'transaction_type' => 'Income',
                            'description' => 'Pelunasan & Check-In Otomatis (INV-' . $reservation->id . ')',
                            'transaction_date' => now(),
                        ]);
                    }
                } catch (\Exception $e) {
                    // MODE DEBUG: Kirim error langsung ke layar!
                    return response()->json(['success' => false, 'message' => 'ERROR KAS (UPDATE-IN): ' . $e->getMessage()], 500);
                }
            }

            // Pengeluaran / Refund (Expense)
            if ($validatedData['status'] === 'Cancelled') {
                try {
                    $existingRefund = Transaction::where('reservation_id', $reservation->id)->where('transaction_type', 'Expense')->exists();
                    if (!$existingRefund) {
                        Transaction::create([
                            'reservation_id' => $reservation->id,
                            'amount' => $reservation->total_price,
                            'transaction_type' => 'Expense',
                            'description' => 'Refund Pembatalan Reservasi (INV-' . $reservation->id . ')',
                            'transaction_date' => now(),
                        ]);
                    }
                } catch (\Exception $e) {
                    // MODE DEBUG: Kirim error langsung ke layar!
                    return response()->json(['success' => false, 'message' => 'ERROR KAS (UPDATE-OUT): ' . $e->getMessage()], 500);
                }
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Status reservasi berhasil diperbarui',
            'data' => $reservation
        ]);
    }

    public function destroy(string $id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'success' => false,
                'message' => 'Reservasi tidak ditemukan'
            ], 404);
        }

        $reservation->update(['status' => 'Cancelled']);

        try {
            $existingRefund = Transaction::where('reservation_id', $reservation->id)->where('transaction_type', 'Expense')->exists();
            if (!$existingRefund) {
                Transaction::create([
                    'reservation_id' => $reservation->id,
                    'amount' => $reservation->total_price,
                    'transaction_type' => 'Expense',
                    'description' => 'Refund Pembatalan Reservasi via Destroy (INV-' . $reservation->id . ')',
                    'transaction_date' => now(),
                ]);
            }
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => 'ERROR KAS (DESTROY): ' . $e->getMessage()], 500);
        }

        return response()->json([
            'success' => true,
            'message' => 'Reservasi berhasil dibatalkan'
        ]);
    }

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
        
        $reservation = Reservation::find($id);
        if (!$reservation) {
            return response()->json(['success' => false, 'message' => 'Reservasi tidak ditemukan.'], 404);
        }

        $room = Room::find($reservation->room_id);

        try {
            if ($request->action === 'Check-in') {
                $reservation->status = 'Checked_In'; 
                if ($room) {
                    $room->status = 'Penuh';
                    $room->save();
                }

                try {
                    $existingIncome = Transaction::where('reservation_id', $reservation->id)->where('transaction_type', 'Income')->exists();
                    if (!$existingIncome) {
                        Transaction::create([
                            'reservation_id' => $reservation->id,
                            'amount' => $reservation->total_price,
                            'transaction_type' => 'Income',
                            'description' => 'Pelunasan di Resepsionis / Check-In (INV-' . $reservation->id . ')',
                            'transaction_date' => now(),
                        ]);
                    }
                } catch (\Exception $e) {
                    // MODE DEBUG: Kirim error langsung ke layar!
                    return response()->json(['success' => false, 'message' => 'ERROR KAS (PROSES-CHECKIN): ' . $e->getMessage()], 500);
                }

            } else if ($request->action === 'Check-out') {
                $reservation->status = 'Checked_Out'; 
                if ($room) {
                    $room->status = 'Kotor'; 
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
                'message' => 'Gagal memproses aksi: ' . $e->getMessage()
            ], 500);
        }
    }

    public function cancelReservation($id)
    {
        $reservation = Reservation::find($id);
        
        if (!$reservation) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan'], 404);
        }

        if ($reservation->status == 'Completed' || $reservation->status == 'Cancelled') {
            return response()->json(['success' => false, 'message' => 'Pesanan ini sudah tidak dapat dibatalkan.'], 400);
        }

        $reservation->status = 'Cancelled';
        $reservation->save();

        try {
            Transaction::create([
                'reservation_id' => $reservation->id,
                'amount' => $reservation->total_price,
                'transaction_type' => 'Expense', 
                'description' => 'Refund Pembatalan Reservasi (INV-' . $reservation->id . ')',
                'transaction_date' => now(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => 'ERROR KAS (CANCEL): ' . $e->getMessage()], 500);
        }

        return response()->json(['success' => true, 'message' => 'Pesanan berhasil dibatalkan.']);
    }

    public function reschedule(Request $request, $id)
    {
        $request->validate([
            'check_in_date' => 'required|date',
            'check_out_date' => 'required|date|after:check_in_date',
        ]);

        $reservation = Reservation::find($id);
        
        if (!$reservation) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan'], 404);
        }

        $reservation->check_in_date = $request->check_in_date;
        $reservation->check_out_date = $request->check_out_date;
        $reservation->save();

        return response()->json(['success' => true, 'message' => 'Jadwal pesanan berhasil diubah.']);
    }
}