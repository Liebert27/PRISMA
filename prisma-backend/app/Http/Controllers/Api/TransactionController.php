<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    /**
     * Menampilkan semua data transaksi (Mungkin untuk Akuntan / Admin)
     */
    public function index()
    {
        // Mengambil transaksi beserta data reservasi yang terkait
        $transactions = Transaction::with('reservation')->orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'data' => $transactions
        ]);
    }

    /**
     * Menyimpan transaksi baru (Dari sistem otomatis maupun form manual Buku Kas)
     */
    public function store(Request $request)
    {
        // 1. Validasi input dari frontend React
        $validatedData = $request->validate([
            // Diubah menjadi nullable karena form manual Buku Kas tidak memiliki ID Reservasi
            'reservation_id' => 'nullable|exists:reservations,id', 
            // FIX: Disesuaikan dengan ENUM database (Income, Expense)
            'transaction_type' => 'required|in:Income,Expense', 
            'amount' => 'required|numeric|min:0',
            'description' => 'required|string|max:255',
            'transaction_date' => 'sometimes|date'
        ]);

        // Jika form frontend (BukuKas.jsx) tidak mengirim tanggal, isi otomatis dengan waktu sekarang
        if (!isset($validatedData['transaction_date'])) {
            $validatedData['transaction_date'] = now();
        }

        // 2. Simpan ke database
        $transaction = Transaction::create($validatedData);

        // 3. Kembalikan response sukses
        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dicatat',
            'data' => $transaction
        ], 201);
    }

    /**
     * Menampilkan satu transaksi secara spesifik
     */
    public function show(string $id)
    {
        $transaction = Transaction::with('reservation')->find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $transaction
        ]);
    }

    /**
     * Mengupdate transaksi (jika diperlukan)
     */
    public function update(Request $request, string $id)
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        $validatedData = $request->validate([
            // FIX: Disesuaikan dengan ENUM database
            'transaction_type' => 'sometimes|in:Income,Expense',
            'amount' => 'sometimes|numeric|min:0',
            'description' => 'sometimes|string|max:255',
        ]);

        $transaction->update($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil diupdate',
            'data' => $transaction
        ]);
    }

    /**
     * Menghapus data transaksi
     */
    public function destroy(string $id)
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        $transaction->delete();

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dihapus'
        ]);
    }
}