<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class RoomController extends Controller
{
    /**
     * Menampilkan daftar kamar (Dapat difilter berdasarkan status)
     */
    public function index(Request $request)
    {
        $query = Room::query();

        // Filter berdasarkan status jika ada permintaan dari frontend
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // PERBAIKAN: Ubah 'room_number' menjadi 'created_at' atau 'name'
        $rooms = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $rooms
        ], 200);
    }

    /**
     * Menyimpan data kamar baru (Fitur Admin / Room Management)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
        'room_number' => 'required|string|unique:rooms,room_number',
        'name' => 'required|string|max:100',
        'type' => 'required|string|max:50',
        'price' => 'required|numeric|min:0', // Ini dari 'rate'
        'size' => 'nullable|string|max:50',
        'capacity' => 'nullable|string|max:100',
        'bed_type' => 'nullable|string|max:100',
        'description' => 'nullable|string',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048'
         ]);

        // Proses unggah file gambar jika ada
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('rooms', 'public');
            $validated['image'] = $path;
        }

        $room = Room::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Kamar berhasil ditambahkan',
            'data' => $room
        ], 201);
    }

    /**
     * Menampilkan detail spesifik sebuah kamar
     */
    public function show($id)
    {
        $room = Room::find($id);

        if (!$room) {
            return response()->json([
                'success' => false,
                'message' => 'Kamar tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $room
        ], 200);
    }

    /**
     * Memperbarui data kamar atau status operasional
     */
    public function update(Request $request, $id)
    {
        $room = Room::find($id);

        if (!$room) {
            return response()->json([
                'success' => false,
                'message' => 'Kamar tidak ditemukan'
            ], 404);
        }

                    $validated = $request->validate([
                'name' => 'required|string|max:100',
                'type' => 'required|string|max:50',
                'price' => 'required|numeric|min:0', // Ini dari 'rate'
                'total_units' => 'required|integer|min:1', // Ini dari 'total'
                'size' => 'nullable|string|max:50',
                'capacity' => 'nullable|string|max:100',
                'bed_type' => 'nullable|string|max:100',
                'description' => 'nullable|string',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048'
            ]);

        // Proses update gambar baru dan hapus gambar lama jika ada penggantian
        if ($request->hasFile('image')) {
            if ($room->image) {
                Storage::disk('public')->delete($room->image);
            }
            $path = $request->file('image')->store('rooms', 'public');
            $validated['image'] = $path;
        }

        $room->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data kamar berhasil diperbarui',
            'data' => $room
        ], 200);
    }

    /**
     * Menghapus data kamar dari sistem
     */
    public function destroy($id)
    {
        $room = Room::find($id);

        if (!$room) {
            return response()->json([
                'success' => false,
                'message' => 'Kamar tidak ditemukan'
            ], 404);
        }

        // Hapus file berkas gambar dari storage sebelum menghapus record database
        if ($room->image) {
            Storage::disk('public')->delete($room->image);
        }

        $room->delete();

        return response()->json([
            'success' => true,
            'message' => 'Kamar berhasil dihapus'
        ], 200);
    }

    public function updateBulkPrice(Request $request)
{
    $request->validate([
        'name' => 'required|string',
        'price' => 'required|numeric|min:0'
    ]);

    // Update seluruh ruangan dengan kriteria nama yang sama
    $updatedCount = \App\Models\Room::where('name', $request->name)
        ->update(['price' => $request->price]);

    return response()->json([
        'success' => true,
        'message' => 'Tarif untuk ' . $updatedCount . ' unit ' . $request->name . ' berhasil disinkronisasi.'
    ]);
}
}