<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Room;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::create([
            'name' => 'System Administrator',
            'email' => 'admin@mail.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
            'phone' => '081100001111'
        ]);

        // Seed Guest
        User::create([
            'name' => 'Pedro Al Buchori',
            'email' => 'tamu@mail.com',
            'password' => Hash::make('tamu123'),
            'role' => 'guest',
            'phone' => '081234567890'
        ]);

        // Seed Rooms
        Room::insert([
            [
                'room_code' => 'RM-001',
                'name' => 'Junior Suite',
                'type' => 'Suite',
                'price' => 3200000,
                'total_units' => 6,
                'image_path' => '/image/GRAND_DELUXE_01.jpg',
                'status' => 'Active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'room_code' => 'RM-002',
                'name' => 'Deluxe Room',
                'type' => 'Deluxe',
                'price' => 850000,
                'total_units' => 15,
                'image_path' => '/image/room.jpg',
                'status' => 'Active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'room_code' => 'RM-003',
                'name' => 'Superior Room',
                'type' => 'Standard',
                'price' => 650000,
                'total_units' => 30,
                'image_path' => '/image/Executive_room_1.webp',
                'status' => 'Full',
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ]);
    }
}
