<?php

namespace App\Http\Controllers\Web;

use App\Enums\BookingStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Booking\StoreBookingWebRequest;
use App\Http\Requests\Booking\UpdateBookingWebRequest;
use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class BookingWebController extends Controller
{
    use AuthorizesRequests;
    
    public function index(): Response
    {
        return Inertia::render('bookings/index', [
            'bookings' => Booking::with([
                'customer',
                'service',
                'serviceJob',
            ])
                ->latest('booking_date')
                ->latest('booking_time')
                ->get(),

            'customers' => User::where('role', UserRole::CUSTOMER->value)
                ->orderBy('name')
                ->get(['id', 'name']),

            'services' => Service::orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    public function store(StoreBookingWebRequest $request): RedirectResponse
    {
        Booking::create([
            ...$request->validated(),
            'status' => BookingStatus::PENDING,
        ]);

        return to_route('bookings.index')
            ->with('success', 'Booking created successfully.');
    }  
    
    public function update(UpdateBookingWebRequest $request, Booking $booking): RedirectResponse
    {
        $this->authorize('update', $booking);

        if (
            ! in_array($booking->status, [
                BookingStatus::PENDING,
                BookingStatus::CONFIRMED,
            ], true)
            || $booking->serviceJob()
                ->whereNotNull('started_at')
                ->exists()
        ) {
            throw \Illuminate\Validation\ValidationException::withMessages([
                'booking' => 'This booking can no longer be edited.',
            ]);
        }

        $booking->update($request->validated());

        return to_route('bookings.index')
            ->with('success', 'Booking updated successfully.');
    } 

    public function cancel(Booking $booking): RedirectResponse
    {
        $this->authorize('cancel', $booking);

        $booking->update([
            'status' => BookingStatus::CANCELLED,
        ]);

        return to_route('bookings.index')
            ->with('success', 'Booking cancelled successfully.');
    }
}