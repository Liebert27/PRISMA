<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class RoomController extends Controller
{
    // Mengambil semua data kamar
    public function index()
    {
        $rooms = Room::all()->map(function($room) {
            // Mengubah path gambar menjadi URL penuh agar bisa diakses React
            if ($room->image) {
                $room->image = url(Storage::url($room->image));
            }
            return $room;
        });

        return response()->json($rooms, 200);
    }

    // Menambah kamar baru (Termasuk upload gambar)
    public function store(Request $request)
    {
        $request->validate([
            'code' => 'required|string|unique:rooms',
            'name' => 'required|string',
            'type' => 'required|string',
            'price' => 'required|numeric',
            'total' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048'
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('rooms', 'public');
        }

        $room = Room::create([
            'code' => $request->code,
            'name' => $request->name,
            'type' => $request->type,
            'price' => $request->price,
            'total' => $request->total,
            'available' => $request->total, // Awalnya ketersediaan sama dengan total unit
            'image' => $imagePath,
            'status' => 'Active'
        ]);

        return response()->json(['message' => 'Kamar berhasil ditambahkan', 'data' => $room], 21);
    }

    // Memperbarui harga atau data kamar
    public function update(Request $request, $id)
    {
        $room = Room::findOrFail($id);

        $request->validate([
            'price' => 'required|numeric',
            'status' => 'required|string'
        ]);

        $room->update([
            'price' => $request->price,
            'status' => $request->status
        ]);

        return response()->json(['message' => 'Data kamar berhasil diperbarui', 'data' => $room], 200);
    }
}