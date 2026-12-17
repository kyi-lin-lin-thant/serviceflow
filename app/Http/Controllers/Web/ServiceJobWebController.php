<?php

namespace App\Http\Controllers\Web;

use App\Enums\BookingStatus;
use App\Enums\ServiceJobStatus;
use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\ServiceJob;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ServiceJobWebController extends Controller
{
    public function index(): Response
    {
        $jobs = ServiceJob::query()
            ->with([
                'booking.customer',
                'booking.service',
                'jobAssignments' => function ($query) {
                    $query
                        ->whereNull('unassigned_at')
                        ->with('staff');
                },
            ])
            ->latest()
            ->get();
        
        $staff = User::query()
            ->where('role', UserRole::STAFF)
            ->orderBy('name')
            ->get(['id', 'name']);

        return Inertia::render('jobs/index', [
            'jobs' => $jobs,
            'staff' => $staff,
        ]);
    }

    public function store(Booking $booking): RedirectResponse
    {
        if ($booking->status === BookingStatus::CANCELLED) {
            return back()->withErrors(['job' => 'A service job cannot be created for a cancelled booking.', ]);
        }

        if ($booking->serviceJob()->exists()) {
            return back()->withErrors(['job' => 'A service job already exists for this booking.', ]);
        }

        ServiceJob::create([
            'booking_id' => $booking->id,
            'status' => ServiceJobStatus::PENDING,
        ]);

        return back()->with('success', 'Service job created successfully.');
    }

    public function start(ServiceJob $serviceJob): RedirectResponse
    {
        if ($serviceJob->status !== ServiceJobStatus::PENDING) {
            return back()->withErrors(['job' => 'Only pending jobs can be started.', ]);
        }

        if ($serviceJob->booking->status === BookingStatus::CANCELLED) {
            return back()->withErrors(['job' => 'A job cannot be started for a cancelled booking.', ]);
        }

        $serviceJob->update([
            'status' => ServiceJobStatus::IN_PROGRESS,
            'started_at' => now(),
        ]);

        return back()->with('success', 'Service job started successfully.');
    }

    public function complete(ServiceJob $serviceJob): RedirectResponse
    {
        if ($serviceJob->status !== ServiceJobStatus::IN_PROGRESS) {
            return back()->withErrors(['job' => 'Only jobs in progress can be completed.', ]);
        }

        $serviceJob->update([
            'status' => ServiceJobStatus::COMPLETED,
            'completed_at' => now(),
        ]);

        return back()->with('success', 'Service job completed successfully.');
    }
}
