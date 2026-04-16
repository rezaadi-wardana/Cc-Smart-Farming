<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class WeatherController extends Controller
{
    public function current(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'location' => 'Semarang, Indonesia',
                'condition' => 'Sunny',
                'temperature' => 23,
                'humidity' => 65,
                'icon' => 'sunny',
            ],
        ]);
    }
}
