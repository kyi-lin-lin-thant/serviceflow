<?php

use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ServiceCategoryController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Auth\LoginController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Auth
Route::post('/login', LoginController::class);

// Service Categories
Route::get('/service-categories', [ServiceCategoryController::class, 'index']);
Route::post('/service-categories', [ServiceCategoryController::class, 'store']);
Route::get('/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'show']);
Route::put('/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'update']);
Route::patch('/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'patch']);
Route::delete('/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'destroy']);

// Services
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{service}', [ServiceController::class, 'show']);
Route::middleware(['auth:sanctum', 'role:manager'])->group(function () {
    Route::post('/services', [ServiceController::class, 'store']);
    Route::put('/services/{service}', [ServiceController::class, 'update']);
    Route::patch('/services/{service}', [ServiceController::class, 'patch']);
    Route::delete('/services/{service}', [ServiceController::class, 'destroy']);
});

// Bookings
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings/{booking}', [BookingController::class, 'show']);
    Route::put('/bookings/{booking}', [BookingController::class, 'update']);
    // Route::patch('/bookings/{booking}', [BookingController::class, 'patch']);
    Route::delete('/bookings/{booking}', [BookingController::class, 'destroy']);
});
