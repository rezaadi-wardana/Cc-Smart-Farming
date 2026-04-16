<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Land;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LandController extends Controller
{
    public function index(): JsonResponse
    {
        $lands = Land::all();
        
        return response()->json([
            'success' => true,
            'data' => $lands,
            'total' => $lands->count(),
        ]);
    }

    public function show(Land $land): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $land,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'size' => 'required|numeric|min:0',
            'crop_type' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
        ]);

        $land = Land::create($validated);

        return response()->json([
            'success' => true,
            'data' => $land,
        ], 201);
    }

    public function update(Request $request, Land $land): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'size' => 'sometimes|numeric|min:0',
            'crop_type' => 'sometimes|string|max:255',
            'location' => 'nullable|string|max:255',
            'auto_watering' => 'sometimes|boolean',
            'auto_fertilizing' => 'sometimes|boolean',
            'npk' => 'nullable|numeric',
            'soil_temperature' => 'nullable|numeric',
            'soil_ph' => 'nullable|numeric',
            'soil_moisture' => 'nullable|numeric',
            'env_temperature' => 'nullable|numeric',
            'env_humidity' => 'nullable|numeric',
        ]);

        $land->update($validated);

        return response()->json([
            'success' => true,
            'data' => $land,
        ]);
    }

    public function destroy(Land $land): JsonResponse
    {
        $land->delete();

        return response()->json([
            'success' => true,
            'message' => 'Land deleted successfully',
        ]);
    }

    public function toggleWatering(Land $land): JsonResponse
    {
        $land->update(['auto_watering' => !$land->auto_watering]);

        return response()->json([
            'success' => true,
            'data' => $land,
        ]);
    }

    public function toggleFertilizing(Land $land): JsonResponse
    {
        $land->update(['auto_fertilizing' => !$land->auto_fertilizing]);

        return response()->json([
            'success' => true,
            'data' => $land,
        ]);
    }
}
