<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Refund;
use Illuminate\Support\Facades\DB; // Untuk transaksi database yang aman

class RefundController extends Controller
{
    // Mengambil semua data refund
    public function index()
    {
        $refunds = Refund::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'data' => $refunds
        ]);
    }

    // Memproses status refund dan mencatat ke buku kas
    public function update(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:Pending,Processed'
        ]);

        try {
            DB::beginTransaction();

            $refund = Refund::findOrFail($id);
            $refund->status = $request->status;
            $refund->save();

            // LOGIKA OTOMATIS: Jika diproses, catat ke tabel transactions (Buku Kas)
            if ($request->status === 'Processed') {
                // Pastikan Anda sudah memiliki Model Transaction. 
                // Jika namanya berbeda (misal Kas), sesuaikan bagian ini.
                \App\Models\Transaction::create([
                    'type' => 'Expense',
                    'description' => 'Pengembalian Dana (Refund) - ' . $refund->guest_name . ' (INV: ' . $refund->reservation_id . ')',
                    'amount' => $refund->amount
                ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Status refund berhasil diperbarui dan dicatat ke kas.',
                'data' => $refund
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal memproses refund: ' . $e->getMessage()
            ], 500);
        }
    }
}