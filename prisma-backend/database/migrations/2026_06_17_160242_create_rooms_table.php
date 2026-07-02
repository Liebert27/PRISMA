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
        $table->string('code')->unique(); // Contoh: RM-001
        $table->string('name');          // Contoh: Junior Suite
        $table->string('type');          // Standard, Deluxe, Suite
        $table->integer('price');         // Tarif dasar
        $table->integer('total');         // Total unit kamar
        $table->integer('available');     // Unit yang tersedia
        $table->string('image')->nullable(); // Path foto kamar
        $table->string('status')->default('Active'); // Active, Full, Maintenance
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
