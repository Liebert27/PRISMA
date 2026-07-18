<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    use HasFactory;

    protected $fillable = [
        'room_number',
        'name', 
        'type', 
        'price', 
        'total_units', 
        'size', 
        'capacity', 
        'bed_type', 
        'description', 
        'image', 
        'status'
];

    /**
     * Relasi ke Reservation (Satu kamar dapat memiliki banyak riwayat reservasi)
     */
    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}