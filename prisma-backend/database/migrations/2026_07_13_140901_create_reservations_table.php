<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            // Menghubungkan ke tabel users (Tamu yang memesan)
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            // Menghubungkan ke tabel rooms (Kamar yang dipesan)
            $table->foreignId('room_id')->constrained('rooms')->onDelete('cascade');
            
            $table->date('check_in_date');
            $table->date('check_out_date');
            $table->decimal('total_price', 15, 2);
            $table->enum('status', ['Pending', 'Confirmed', 'Checked_In', 'Checked_Out', 'Cancelled'])->default('Pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};