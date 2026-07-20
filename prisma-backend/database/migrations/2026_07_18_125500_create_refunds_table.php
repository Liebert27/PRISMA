<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::create('refunds', function (Blueprint $table) {
        $table->id();
        $table->string('refund_code')->unique();
        $table->string('reservation_id'); // Cth: INV-20260515-089
        $table->string('guest_name');
        $table->decimal('amount', 15, 2);
        $table->string('reason');
        $table->string('bank_account');
        $table->enum('status', ['Pending', 'Processed'])->default('Pending');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('refunds');
    }
};
