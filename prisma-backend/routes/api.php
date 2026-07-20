<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

// Controllers
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\TransactionController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\RefundController; 
use App\Http\Controllers\Api\UserController;

// ==========================================
// RUTE PUBLIK (Bisa diakses tanpa login)
// ==========================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Tamu yang belum login tetap bisa melihat daftar & detail kamar
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{id}', [RoomController::class, 'show']);

// (Opsional) Mengambil list user
Route::get('/users', [UserController::class, 'index']);

// ==========================================
// RUTE TERPROTEKSI (Wajib membawa Token Sanctum)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    
    // Bisa diakses semua pengguna yang sudah login
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // --- FITUR UMUM TERPROTEKSI ---
    Route::post('/reservations', [ReservationController::class, 'store']);
    Route::get('/users/{userId}/reservations', [ReservationController::class, 'getUserHistory']);
    Route::post('/reservations/{id}/cancel', [ReservationController::class, 'cancelReservation']);
    Route::post('/reservations/{id}/reschedule', [ReservationController::class, 'reschedule']);

    // --- AREA ADMIN & OWNER ---
    Route::middleware('role:admin,owner')->group(function () {
        Route::get('/admin/dashboard', [DashboardController::class, 'index']);
        
        // Manajemen Kamar
        Route::post('/rooms', [RoomController::class, 'store']);
        Route::put('/rooms/{id}', [RoomController::class, 'update']);
        Route::delete('/rooms/{id}', [RoomController::class, 'destroy']);
        Route::put('/rooms/bulk-price', [RoomController::class, 'updateBulkPrice']);
        
        // Manajemen Reservasi
        Route::post('/admin/reservations/{id}/action', [ReservationController::class, 'processAction']);
        Route::get('/reservations', [ReservationController::class, 'index']);
        Route::get('/reservations/{id}', [ReservationController::class, 'show']);
        Route::put('/reservations/{id}', [ReservationController::class, 'update']);
        Route::delete('/reservations/{id}', [ReservationController::class, 'destroy']);
    });

    // --- AREA ACCOUNTING, ADMIN & OWNER ---
    // FIX: Tambahkan 'admin' agar bisa melihat dan mencatat Buku Kas
    Route::middleware('role:accounting,owner,admin')->group(function () {
        // Cukup gunakan apiResource, ini otomatis membuat route GET, POST, PUT, DELETE untuk '/transactions'
        Route::apiResource('transactions', TransactionController::class);
        
        // Manajemen Refund
        Route::get('/refunds', [RefundController::class, 'index']);
        Route::put('/refunds/{id}', [RefundController::class, 'update']);
    });

    // --- AREA KHUSUS OWNER & ADMIN ---
    // FIX: Tambahkan 'admin' agar rute laporan omzet bisa ditarik
    Route::middleware('role:owner,admin')->group(function () {
        // Laporan Keuangan (Omzet)
        Route::get('/reports/omzet', [ReportController::class, 'omzet']);
    });

});

// ==========================================
// ROUTE KHUSUS DEVELOPER 
// ==========================================
Route::post('/dev/create-user', function (Request $request) {
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|min:6',
        'role' => 'required|string'
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => $request->role, 
    ]);

    return response()->json([
        'success' => true,
        'message' => 'User ' . $user->name . ' berhasil dibuat sebagai ' . $user->role
    ]);
});