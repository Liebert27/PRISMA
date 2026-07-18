<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('rooms', function (Blueprint $table) {
            // Menambahkan kolom room_number (diatur nullable sementara agar data lama tidak error)
            $table->string('room_number')->after('id')->nullable();
            
            // Menghapus kolom total_units karena sudah tidak diperlukan
            if (Schema::hasColumn('rooms', 'total_units')) {
                $table->dropColumn('total_units');
            }
        });
    }

    public function down()
    {
        Schema::table('rooms', function (Blueprint $table) {
            $table->dropColumn('room_number');
            $table->integer('total_units')->default(1);
        });
    }
};