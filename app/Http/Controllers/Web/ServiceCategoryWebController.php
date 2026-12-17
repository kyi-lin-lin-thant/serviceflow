<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\ServiceCategory\StoreServiceCategoryRequest;
use App\Http\Requests\ServiceCategory\UpdateServiceCategoryRequest;
use App\Models\ServiceCategory;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ServiceCategoryWebController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('service-categories/index', [
            'serviceCategories' => ServiceCategory::withCount('services')
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function store(StoreServiceCategoryRequest $request): RedirectResponse
    {
        ServiceCategory::create($request->validated());

        return to_route('service-categories.index')
            ->with('success', 'Category created successfully.');
    }

    public function update(UpdateServiceCategoryRequest $request, ServiceCategory $serviceCategory): RedirectResponse
    {
        $serviceCategory->update($request->validated());

        return to_route('service-categories.index')
            ->with('success', 'Category updated successfully.');
    }

    public function destroy(ServiceCategory $serviceCategory): RedirectResponse
    {
        if ($serviceCategory->services()->exists()) {
            return to_route('service-categories.index')
            ->with('error', 'Cannot delete a category that has services.');
        }

        $serviceCategory->delete();

        return to_route('service-categories.index')
            ->with('success', 'Category deleted successfully.');
    }
}
