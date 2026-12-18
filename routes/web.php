<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Web\ServiceWebController;
use App\Http\Controllers\Web\ServiceCategoryWebController;
use App\Http\Controllers\Web\BookingWebController;
use App\Http\Controllers\Web\ServiceJobWebController;
use App\Http\Controllers\Web\JobAssignmentWebController;
use App\Http\Controllers\Web\StaffWebController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // services
    Route::get('services', [ServiceWebController::class, 'index'])->name('services.index');
    Route::middleware('role:manager')->group(function () {
        Route::post('services', [ServiceWebController::class, 'store'])->name('services.store');
        Route::put('services/{service}', [ServiceWebController::class, 'update'])->name('services.update');
        Route::delete('services/{service}', [ServiceWebController::class, 'destroy'])->name('services.destroy');
    });

    // service-categories
    Route::get('service-categories', [ServiceCategoryWebController::class, 'index'])->name('service-categories.index');
    Route::middleware('role:manager')->group(function () {
        Route::post('service-categories', [ServiceCategoryWebController::class, 'store'])->name('service-categories.store');
        Route::put('service-categories/{serviceCategory}', [ServiceCategoryWebController::class, 'update'])->name('service-categories.update');
        Route::delete('service-categories/{serviceCategory}', [ServiceCategoryWebController::class, 'destroy'])->name('service-categories.destroy');
    });

    // bookings
    Route::get('bookings', [BookingWebController::class, 'index'])
        ->name('bookings.index');
    Route::middleware('role:manager')->group(function () {
        Route::post('bookings', [BookingWebController::class, 'store'])
            ->name('bookings.store');
        Route::put('bookings/{booking}', [BookingWebController::class, 'update'])
            ->name('bookings.update');
        Route::patch('bookings/{booking}/cancel', [BookingWebController::class, 'cancel'])
            ->name('bookings.cancel');
    });

    // service-jobs
    Route::middleware('role:manager')->group(function () {
        Route::get('jobs', [ServiceJobWebController::class, 'index'])
            ->name('service-jobs.index');
        Route::post('bookings/{booking}/service-job', [ServiceJobWebController::class, 'store'])
            ->name('bookings.service-job.store');
        Route::patch('service-jobs/{serviceJob}/start', [ServiceJobWebController::class, 'start'])
            ->name('service-jobs.start');
        Route::patch('service-jobs/{serviceJob}/complete', [ServiceJobWebController::class, 'complete'])
            ->name('service-jobs.complete');
    });

    // job-assignments
    Route::middleware('role:manager')->group(function () {
        Route::get('job-assignments', [JobAssignmentWebController::class, 'index'])
            ->name('job-assignments.index');
        Route::post('service-jobs/{serviceJob}/assign', [JobAssignmentWebController::class, 'assign'])
            ->name('service-jobs.assign');
        Route::patch('job-assignments/{jobAssignment}/unassign', [JobAssignmentWebController::class, 'unassign'])
            ->name('job-assignments.unassign');
        Route::patch('job-assignments/{jobAssignment}/reassign', [JobAssignmentWebController::class, 'reassign'])
            ->name('job-assignments.reassign');
    });

    // staff
    Route::middleware('role:manager')->group(function () {
        Route::get('staff', [StaffWebController::class, 'index'])
            ->name('staff.index');
        Route::post('staff', [StaffWebController::class, 'store'])
            ->name('staff.store');
    });

    // Route::inertia('staff-availability', 'staff-availability/index')->name('staff-availability.index');
    // Route::inertia('invoices', 'invoices/index')->name('invoices.index');
    // Route::inertia('payments', 'payments/index')->name('payments.index');
    // Route::inertia('reviews', 'reviews/index')->name('reviews.index');
    // Route::inertia('notifications', 'notifications/index')->name('notifications.index');
});

require __DIR__.'/settings.php';

Route::get('/react-practice', function() {
    return Inertia::render('react-practice');
});
