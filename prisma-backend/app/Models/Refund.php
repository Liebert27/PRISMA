<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Refund extends Model
{
    use HasFactory;

    protected $fillable = [
        'refund_code',
        'reservation_id',
        'guest_name',
        'amount',
        'reason',
        'bank_account',
        'status'
    ];
}