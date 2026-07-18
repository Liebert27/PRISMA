<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'room_id',
        'check_in_date',
        'check_out_date',
        'total_price',
        'status'
    ];

    // Relasi balik ke User (Satu reservasi dimiliki oleh satu User/Tamu)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi balik ke Room (Satu reservasi memesan satu Kamar)
    public function room()
    {
        return $this->belongsTo(Room::class);
    }

    // Relasi ke Transactions (Satu reservasi bisa memiliki beberapa catatan transaksi, misal: Down Payment + Pelunasan)
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}