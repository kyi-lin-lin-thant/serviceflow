<?php

namespace App\Http\Controllers\Web;

use App\Enums\JobAssignmentStatus;
use App\Enums\ServiceJobStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\JobAssignment;
use App\Models\ServiceJob;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\DB;

class JobAssignmentWebController extends Controller
{
    public function index(): Response
    {
        $assignments = JobAssignment::query()
            ->with([
                'job.booking.customer',
                'job.booking.service',
                'staff',
            ])
            ->latest('assigned_at')
            ->get();

        $staff = User::query()
            ->where('role', UserRole::STAFF)
            ->orderBy('name')
            ->get(['id', 'name']);

        return Inertia::render('job-assignments/index', [
            'assignments' => $assignments,
            'staff' => $staff,
        ]);
    }

    public function assign(Request $request, ServiceJob $serviceJob): RedirectResponse 
    {
        $validated = $request->validate([
            'staff_id' => ['required', 'integer', 'exists:users,id'],
        ]);

        if ($serviceJob->status === ServiceJobStatus::COMPLETED) {
            return back()->withErrors([
                'assignment' => 'Completed jobs cannot be assigned.',
            ]);
        }

        $staff = User::findOrFail($validated['staff_id']);

        if ($staff->role !== UserRole::STAFF) {
            return back()->withErrors([
                'assignment' => 'Only staff users can be assigned to jobs.',
            ]);
        }

        $alreadyAssigned = $serviceJob->jobAssignments()
            ->where('staff_id', $staff->id)
            ->whereNull('unassigned_at')
            ->exists();
        
        if ($alreadyAssigned) {
            return back()->withErrors([
                'assignment' => 'This staff member is already assigned to the job.',
            ]);
        }   

        $serviceJob->jobAssignments()->create([
            'staff_id' => $staff->id,
            'assigned_at' => now(),
            'status' => JobAssignmentStatus::PENDING,
        ]);

        return back()->with('success', 'Staff assigned successfully.');
    }

    public function unassign(JobAssignment $jobAssignment): RedirectResponse
    {
        if ($jobAssignment->unassigned_at !== null) {
            return back()->withErrors([
                'assignment' => 'This staff assignment is already inactive.',
            ]);
        }

        if ($jobAssignment->job->status === ServiceJobStatus::COMPLETED) {
            return back()->withErrors([
                'assignment' => 'Completed jobs cannot be assigned.',
            ]);
        }

        $jobAssignment->update([
            'unassigned_at' => now(),
            'status' => JobAssignmentStatus::UNASSIGNED,
        ]);

        return back()->with('success', 'Staff unassigned successfully.');
    }

    public function reassign(Request $request, JobAssignment $jobAssignment): RedirectResponse {
        $validated = $request->validate([
            'staff_id' => ['required', 'integer', 'exists:users,id'],
        ]);

        $newStaff = User::findOrFail($validated['staff_id']);

        if ($newStaff->role !== UserRole::STAFF) {
            return back()->withErrors([
                'assignment' => 'Only staff users can be assigned.',
            ]);
        }

        DB::transaction(function () use ($jobAssignment, $newStaff) {
            $oldAssignment = JobAssignment::query()
                ->whereKey($jobAssignment->id)
                ->lockForUpdate()
                ->firstOrFail();

            $job = ServiceJob::query()
                ->whereKey($oldAssignment->job_id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($oldAssignment->unassigned_at !== null) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'assignment' => 'This assignment is already inactive.',
                ]);
            }

            if ($job->status === ServiceJobStatus::COMPLETED) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'assignment' => 'Completed jobs cannot be reassigned.',
                ]);
            }

            $alreadyAssigned = $job->jobAssignments()
                ->where('staff_id', $newStaff->id)
                ->whereNull('unassigned_at')
                ->exists();

            if ($alreadyAssigned) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'assignment' => 'This staff member is already assigned.',
                ]);
            }

            $oldAssignment->update([
                'unassigned_at' => now(),
                'status' => JobAssignmentStatus::UNASSIGNED,
            ]);

            $job->jobAssignments()->create([
                'staff_id' => $newStaff->id,
                'assigned_at' => now(),
                'status' => JobAssignmentStatus::PENDING,
            ]);
        });

        return back()->with('success', 'Staff reassigned successfully.');
    }
}
