<?php

namespace App\Http\Controllers\Web;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StaffWebController extends Controller
{
    public function index(): Response
    {
        $staff = User::query()
            ->where('role', UserRole::STAFF)
            ->latest()
            ->get(['id', 'name', 'email', 'phone', 'created_at']);
        
        return Inertia::render('staff/index', ['staff' => $staff]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:20'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        User::create([
            ...$validated,
            'role' => UserRole::STAFF,
        ]);
        
        return back()->with('success', 'Staff created successfully.');
    }
}
