<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Http\Requests\Service\StoreServiceRequest;
use App\Http\Requests\Service\UpdateServiceRequest;

class ServiceWebController extends Controller
{
     public function index(): Response
     {
        return Inertia::render('services/index', [
            'services' => Service::with('category')
                ->latest()
                ->get(),
            
            'categories' => ServiceCategory::orderBy('name')
                ->get(['id', 'name']),
        ]);
     }

     public function store(StoreServiceRequest $request): RedirectResponse
     {
        Service::create($request->validated());

        return to_route('services.index')
            ->with('success', 'Service created successfully.');
     }

     public function update(UpdateServiceRequest $request, Service $service): RedirectResponse
     {
        $service->update($request->validated());

        return to_route('services.index')
            ->with('success', 'Service updated successfully.');
     }

     public function destroy(Service $service): RedirectResponse
     {
        $service->delete();

        return to_route('services.index')
            ->with('success', 'Service deleted successfully.');
     }
}
