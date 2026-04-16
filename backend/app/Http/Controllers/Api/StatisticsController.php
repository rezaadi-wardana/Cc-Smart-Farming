<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Land;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StatisticsController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $landId = $request->query('land_id');
        $period = $request->query('period', 'daily');

        $lands = Land::all();
        
        if ($landId && $landId !== 'all') {
            $land = Land::find($landId);
            $data = $this->generateStatisticsForLand($land, $period);
        } else {
            $data = $this->generateAggregateStatistics($lands, $period);
        }

        return response()->json([
            'success' => true,
            'data' => $data,
            'lands' => $lands->map(fn($l) => ['id' => $l->id, 'name' => $l->name]),
        ]);
    }

    private function generateStatisticsForLand($land, $period): array
    {
        $labels = $this->getLabels($period);
        $count = count($labels);

        return [
            'labels' => $labels,
            'npk' => [
                'nitrogen' => $this->generateRandomData($count, 20, 50),
                'phosphor' => $this->generateRandomData($count, 15, 35),
                'kalium' => $this->generateRandomData($count, 25, 55),
            ],
            'soil_temperature' => $this->generateRandomData($count, 20, 35),
            'soil_ph' => $this->generateRandomData($count, 5.5, 8.0),
            'soil_moisture' => $this->generateRandomData($count, 30, 70),
            'env_temperature' => $this->generateRandomData($count, 22, 32),
            'env_humidity' => $this->generateRandomData($count, 40, 80),
            'averages' => [
                'soil_temperature' => round($land->soil_temperature ?? rand(22, 28), 1),
                'soil_moisture' => round($land->soil_moisture ?? rand(40, 60), 1),
                'env_temperature' => round($land->env_temperature ?? rand(24, 30), 1),
                'env_humidity' => round($land->env_humidity ?? rand(50, 70), 1),
            ],
        ];
    }

    private function generateAggregateStatistics($lands, $period): array
    {
        $labels = $this->getLabels($period);
        $count = count($labels);

        $avgSoilTemp = $lands->avg('soil_temperature') ?? 25;
        $avgSoilMoisture = $lands->avg('soil_moisture') ?? 45;
        $avgEnvTemp = $lands->avg('env_temperature') ?? 27;
        $avgEnvHumidity = $lands->avg('env_humidity') ?? 60;

        return [
            'labels' => $labels,
            'npk' => [
                'nitrogen' => $this->generateRandomData($count, 25, 45),
                'phosphor' => $this->generateRandomData($count, 18, 30),
                'kalium' => $this->generateRandomData($count, 30, 50),
            ],
            'soil_temperature' => $this->generateRandomData($count, 22, 30),
            'soil_ph' => $this->generateRandomData($count, 6.0, 7.5),
            'soil_moisture' => $this->generateRandomData($count, 35, 60),
            'env_temperature' => $this->generateRandomData($count, 24, 30),
            'env_humidity' => $this->generateRandomData($count, 45, 70),
            'averages' => [
                'soil_temperature' => round($avgSoilTemp, 1),
                'soil_moisture' => round($avgSoilMoisture, 1),
                'env_temperature' => round($avgEnvTemp, 1),
                'env_humidity' => round($avgEnvHumidity, 1),
            ],
        ];
    }

    private function getLabels($period): array
    {
        return match ($period) {
            'daily' => ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
            'weekly' => ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
            'monthly' => ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
            default => ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        };
    }

    private function generateRandomData($count, $min, $max): array
    {
        $data = [];
        for ($i = 0; $i < $count; $i++) {
            $data[] = round($min + (mt_rand() / mt_getrandmax()) * ($max - $min), 1);
        }
        return $data;
    }

    public function weather(): JsonResponse
    {
        $weatherData = [
            [
                'day' => 'Sen',
                'icon' => '☀️',
                'condition' => 'Cerah',
                'temperature' => 28,
                'rain' => 0,
            ],
            [
                'day' => 'Sel',
                'icon' => '🌤️',
                'condition' => 'Cerah Berawan',
                'temperature' => 27,
                'rain' => 1,
            ],
            [
                'day' => 'Rab',
                'icon' => '☁️',
                'condition' => 'Berawan',
                'temperature' => 26,
                'rain' => 3,
            ],
            [
                'day' => 'Kam',
                'icon' => '🌧️',
                'condition' => 'Hujan Ringan',
                'temperature' => 25,
                'rain' => 12,
            ],
            [
                'day' => 'Jum',
                'icon' => '⛈️',
                'condition' => 'Hujan Lebat',
                'temperature' => 23,
                'rain' => 35,
            ],
            [
                'day' => 'Sab',
                'icon' => '🌧️',
                'condition' => 'Hujan Ringan',
                'temperature' => 24,
                'rain' => 12,
            ],
            [
                'day' => 'Min',
                'icon' => '☁️',
                'condition' => 'Berawan',
                'temperature' => 25,
                'rain' => 2,
            ],
        ];

        $todayIndex = (int) date('N') - 1;
        $today = $weatherData[$todayIndex] ?? $weatherData[0];

        return response()->json([
            'success' => true,
            'data' => [
                'weekly' => $weatherData,
                'today' => $today,
                'date' => now()->locale('id')->isoFormat('dddd, D MMMM YYYY'),
            ],
        ]);
    }
}
