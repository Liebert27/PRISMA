<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'reservation_id',
        'transaction_type',
        'amount',
        'description',
        'transaction_date'
    ];

    // Relasi balik ke Reservasi
    public function reservation()
    {
        return $this->belongsTo(Reservation::class);
    }
}