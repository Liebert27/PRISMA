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
    Schema::create('rooms', function (Blueprint $table) {
        $table->id();
        $table->string('name');                 // Contoh: Junior Suite
        $table->string('type');                 // Contoh: Standard, Deluxe, Suite
        $table->decimal('price', 15, 2);        // Untuk menyimpan 'rate'
        $table->integer('total_units');         // Untuk menyimpan 'total'
        $table->string('size')->nullable();     // Untuk 'size' (Opsional)
        $table->string('capacity')->nullable(); // Untuk 'capacity' (Opsional)
        $table->string('bed_type')->nullable(); // Untuk 'bedType' (Opsional)
        $table->text('description')->nullable();
        $table->string('image')->nullable();
        $table->enum('status', ['Tersedia', 'Penuh', 'Perbaikan'])->default('Tersedia');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};