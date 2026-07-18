<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\TransactionController;
use App\Http\Controllers\Api\ReservationController;
use App\Models\User;
use App\Http\Controllers\Api\DashboardController;

// ==========================================
// RUTE PUBLIK (Bisa diakses tanpa login)
// ==========================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Tamu yang belum login tetap bisa melihat daftar & detail kamar
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{id}', [RoomController::class, 'show']);

Route::get('/users', [App\Http\Controllers\Api\UserController::class, 'index']);

// ==========================================
// RUTE TERPROTEKSI (Wajib membawa Token Sanctum)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    
    // Bisa diakses semua role yang sudah login
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // --- AREA TAMU (GUEST) ---
    Route::middleware('role:guest')->group(function () {
        Route::post('/reservations', [ReservationController::class, 'store']);
        Route::get('/users/{userId}/reservations', [ReservationController::class, 'getUserHistory']);
    });

    // --- AREA ADMIN & OWNER ---
    Route::middleware('role:admin,owner')->group(function () {

        // Rute Dasbor Admin
        Route::get('/admin/dashboard', [DashboardController::class, 'index']);
        // Manajemen Kamar (POST, PUT, DELETE)
        Route::post('/rooms', [RoomController::class, 'store']);
        Route::put('/rooms/{id}', [RoomController::class, 'update']);
        Route::delete('/rooms/{id}', [RoomController::class, 'destroy']);
        
        Route::post('/admin/reservations/{id}/action', [ReservationController::class, 'processAction']);
        // Manajemen Reservasi
        Route::get('/reservations', [ReservationController::class, 'index']);
        Route::get('/reservations/{id}', [ReservationController::class, 'show']);
        Route::put('/reservations/{id}', [ReservationController::class, 'update']);
        Route::delete('/reservations/{id}', [ReservationController::class, 'destroy']);
        

    });

    // --- AREA ACCOUNTING & OWNER ---
    Route::middleware('role:accounting,owner')->group(function () {
        Route::apiResource('transactions', TransactionController::class);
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