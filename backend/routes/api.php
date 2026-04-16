<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\LandController;
use App\Http\Controllers\Api\StatisticsController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\WeatherController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Auth routes (public)
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    
    // Protected routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', [UserController::class, 'current']);
        Route::put('/user', [UserController::class, 'update']);
        Route::post('/user/password', [UserController::class, 'updatePassword']);
        Route::get('/weather', [WeatherController::class, 'current']);
        
        Route::get('/statistics', [StatisticsController::class, 'index']);
        Route::get('/statistics/weather', [StatisticsController::class, 'weather']);
        
        Route::apiResource('lands', LandController::class);
        Route::post('/lands/{land}/toggle-watering', [LandController::class, 'toggleWatering']);
        Route::post('/lands/{land}/toggle-fertilizing', [LandController::class, 'toggleFertilizing']);
    });
});
