<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Land extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'size',
        'crop_type',
        'location',
        'icon_url',
        'auto_watering',
        'auto_fertilizing',
        'npk',
        'soil_temperature',
        'soil_ph',
        'soil_moisture',
        'env_temperature',
        'env_humidity',
    ];

    protected $casts = [
        'size' => 'decimal:2',
        'auto_watering' => 'boolean',
        'auto_fertilizing' => 'boolean',
        'npk' => 'decimal:2',
        'soil_temperature' => 'decimal:2',
        'soil_ph' => 'decimal:2',
        'soil_moisture' => 'decimal:2',
        'env_temperature' => 'decimal:2',
        'env_humidity' => 'decimal:2',
    ];
}
