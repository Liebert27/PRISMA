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
        $transactions = Transaction::with('reservation')->orderBy('transaction_date', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'data' => $transactions
        ]);
    }

    /**
     * Menyimpan transaksi baru (Misal saat tamu membayar pesanan)
     */
    public function store(Request $request)
    {
        // 1. Validasi input dari frontend React
        $validatedData = $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
            'transaction_type' => 'required|in:Income,Expense_Refund',
            'amount' => 'required|numeric|min:0',
            'description' => 'required|string|max:255',
            'transaction_date' => 'required|date'
        ]);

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
            'transaction_type' => 'sometimes|in:Income,Expense_Refund',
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