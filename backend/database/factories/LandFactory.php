<?php

namespace Database\Factories;

use App\Models\Land;
use Illuminate\Database\Eloquent\Factories\Factory;

class LandFactory extends Factory
{
    protected $model = Land::class;

    public function definition(): array
    {
        $crops = ['Padi', 'Jagung', 'Kedelai', 'Cabai', 'Tomat', 'Wortel'];
        
        return [
            'name' => 'Lahan ' . $this->faker->numberBetween(1, 100),
            'size' => $this->faker->randomFloat(1, 1, 10),
            'crop_type' => $this->faker->randomElement($crops),
            'location' => $this->faker->city() . ', Indonesia',
            'icon_url' => null,
            'auto_watering' => $this->faker->boolean(),
            'auto_fertilizing' => $this->faker->boolean(),
            'npk' => $this->faker->randomFloat(1, 30, 80),
            'soil_temperature' => $this->faker->randomFloat(1, 20, 35),
            'soil_ph' => $this->faker->randomFloat(1, 5.5, 8.5),
            'soil_moisture' => $this->faker->randomFloat(1, 20, 80),
            'env_temperature' => $this->faker->randomFloat(1, 25, 38),
            'env_humidity' => $this->faker->randomFloat(1, 40, 90),
        ];
    }
}
