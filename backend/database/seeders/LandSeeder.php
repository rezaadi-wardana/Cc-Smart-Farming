<?php

namespace Database\Seeders;

use App\Models\Land;
use Illuminate\Database\Seeder;

class LandSeeder extends Seeder
{
    public function run(): void
    {
        $lands = [
            [
                'name' => 'Lahan 1',
                'size' => 2,
                'crop_type' => 'Jagung',
                'location' => 'Semarang, Indonesia',
                'auto_watering' => true,
                'auto_fertilizing' => false,
                'npk' => 50,
                'soil_temperature' => 25,
                'soil_ph' => 7.5,
                'soil_moisture' => 45,
                'env_temperature' => 30,
                'env_humidity' => 65,
            ],
            [
                'name' => 'Lahan 2',
                'size' => 4,
                'crop_type' => 'Padi',
                'location' => 'Semarang, Indonesia',
                'auto_watering' => false,
                'auto_fertilizing' => true,
                'npk' => 45,
                'soil_temperature' => 27,
                'soil_ph' => 6.8,
                'soil_moisture' => 52,
                'env_temperature' => 32,
                'env_humidity' => 70,
            ],
            [
                'name' => 'Lahan 3',
                'size' => 3,
                'crop_type' => 'Cabai',
                'location' => 'Kendal, Indonesia',
                'auto_watering' => true,
                'auto_fertilizing' => true,
                'npk' => 55,
                'soil_temperature' => 26,
                'soil_ph' => 6.5,
                'soil_moisture' => 48,
                'env_temperature' => 29,
                'env_humidity' => 68,
            ],
            [
                'name' => 'Lahan 4',
                'size' => 5,
                'crop_type' => 'Tomat',
                'location' => 'Demak, Indonesia',
                'auto_watering' => true,
                'auto_fertilizing' => false,
                'npk' => 60,
                'soil_temperature' => 28,
                'soil_ph' => 6.2,
                'soil_moisture' => 40,
                'env_temperature' => 33,
                'env_humidity' => 55,
            ],
            [
                'name' => 'Lahan 5',
                'size' => 2.5,
                'crop_type' => 'Kentang',
                'location' => 'Ungaran, Indonesia',
                'auto_watering' => false,
                'auto_fertilizing' => true,
                'npk' => 48,
                'soil_temperature' => 24,
                'soil_ph' => 6.0,
                'soil_moisture' => 55,
                'env_temperature' => 27,
                'env_humidity' => 72,
            ],
            [
                'name' => 'Lahan 6',
                'size' => 6,
                'crop_type' => 'Padi',
                'location' => 'Boyolali, Indonesia',
                'auto_watering' => true,
                'auto_fertilizing' => true,
                'npk' => 52,
                'soil_temperature' => 25,
                'soil_ph' => 7.2,
                'soil_moisture' => 60,
                'env_temperature' => 28,
                'env_humidity' => 75,
            ],
            [
                'name' => 'Lahan 7',
                'size' => 3.5,
                'crop_type' => 'Jagung',
                'location' => 'Salatiga, Indonesia',
                'auto_watering' => false,
                'auto_fertilizing' => false,
                'npk' => 42,
                'soil_temperature' => 23,
                'soil_ph' => 6.9,
                'soil_moisture' => 38,
                'env_temperature' => 26,
                'env_humidity' => 62,
            ],
            [
                'name' => 'Lahan 8',
                'size' => 4.5,
                'crop_type' => 'Cabai',
                'location' => 'Kopeng, Indonesia',
                'auto_watering' => true,
                'auto_fertilizing' => false,
                'npk' => 58,
                'soil_temperature' => 20,
                'soil_ph' => 6.3,
                'soil_moisture' => 50,
                'env_temperature' => 22,
                'env_humidity' => 80,
            ],
        ];

        foreach ($lands as $land) {
            Land::create($land);
        }
    }
}
