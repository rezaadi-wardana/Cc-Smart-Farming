<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lands', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->decimal('size', 8, 2);
            $table->string('crop_type');
            $table->string('location')->nullable();
            $table->string('icon_url')->nullable();
            $table->boolean('auto_watering')->default(false);
            $table->boolean('auto_fertilizing')->default(false);
            $table->decimal('npk', 8, 2)->nullable();
            $table->decimal('soil_temperature', 5, 2)->nullable();
            $table->decimal('soil_ph', 4, 2)->nullable();
            $table->decimal('soil_moisture', 5, 2)->nullable();
            $table->decimal('env_temperature', 5, 2)->nullable();
            $table->decimal('env_humidity', 5, 2)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lands');
    }
};
