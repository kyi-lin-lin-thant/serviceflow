import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';

import { dashboard } from '@/routes';
import { Description } from '@radix-ui/react-dialog';

type Service = {
    id: number;
    name: string;
    description: string | null;
    category: {
        id: number;
        name: string;
    }
    price: string;
    duration_minutes: number;
    status: 'active' | 'inactive';
};

type ServicesProps = {
    services: Service[];
    categories: {
        id: number;
        name: string;
    }[];
};

export default function Services({ services, categories }: ServicesProps) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const form = useForm({
        name: '',
        description: '',
        category_id: 0,
        price: '',
        duration_minutes: 30,
        status: 'active' as 'active' | 'inactive',
    });

    function openCreateModal() {
        setEditingService(null);
        form.reset();
        form.clearErrors();
        setIsCreateOpen(true);
    }

    function openEditModal(service: Service) {
        setEditingService(service);

        form.setData({
            name: service.name,
            description: service.description ?? '',
            category_id: service.category.id,
            price: service.price,
            duration_minutes: service.duration_minutes,
            status: service.status,
        });

        form.clearErrors();
        setIsCreateOpen(true);
    }

    function submitService(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const message = editingService
            ? 'Service updated successfully.'
            : 'Service created successfully.';

        const options = {
            onSuccess: () => {
                form.reset();
                form.clearErrors();
                setIsCreateOpen(false);
                setEditingService(null);
                setSuccessMessage(message);
            },
        };

        if (editingService) {
            form.put(`/services/${editingService.id}`, options);
        } else {
            form.post('/services', options);
        }
    }

    function deleteService() {
        if (!serviceToDelete) return;

        router.delete(`/services/${serviceToDelete.id}`, {
            onSuccess: () => {
                setServiceToDelete(null);
                setSuccessMessage('Service deleted successfully.');
            }
        });
    }

    return (
        <>
            <Head title="Services" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {/* Success Message */}
                {successMessage && (
                    <div role="status" aria-live="polite" className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-900/20 dark:text-green-400">
                        <p>{successMessage}</p>

                        <button
                            type="button"
                            onClick={() => setSuccessMessage(null)}
                            aria-label="Dismiss success message"
                            className="rounded-md p-1 hover:bg-green-100 dark:hover:bg-green-900/40"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                )}

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Services
                        </h1>

                        <p className="text-muted-foreground">
                            Manage the services offered by your business.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Add Service
                    </button>
                </div>

                {/* Services Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Service
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Description
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Category
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Price
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Duration
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Status
                                    </th>

                                    <th className="px-5 py-3 text-right text-sm font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {services.map((service) => (
                                    <tr
                                        key={service.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {service.name}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {service.description}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {service.category.name}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {service.price}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {service.duration_minutes} min
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    service.status === 'active'
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                                                }`}
                                            >
                                                <span
                                                    className={`mr-1.5 size-1.5 rounded-full ${
                                                        service.status === 'active'
                                                            ? 'bg-green-600'
                                                            : 'bg-gray-400'
                                                    }`}
                                                />
                                                {service.status === 'active' ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(service)}
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`Edit ${service.name}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setServiceToDelete(service)}
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                    aria-label={`Delete ${service.name}`}
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Create/Edit Service Modal */}
            {isCreateOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl border bg-background p-6 shadow-lg">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    {editingService ? 'Edit Service' : 'Add Service'}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Enter the details of your new service.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsCreateOpen(false);
                                    form.reset();
                                    form.clearErrors();
                                }}
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                                aria-label="Close form"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <form onSubmit={submitService} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="mb-1 block text-sm font-medium">
                                    Service Name
                                </label>
                                <input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    placeholder="e.g. Deep Cleaning"
                                    required
                                />
                                {form.errors.name && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.name}</p>
                                )}
                            </div>

                            {/* Description */}
                            <div>
                                <label htmlFor="description" className="mb-1 block text-sm font-medium">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    value={form.data.description}
                                    onChange={(e) => form.setData('description', e.target.value)}
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    rows={3}
                                    placeholder="Describe the service..."
                                />
                                {form.errors.description && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.description}</p>
                                )}
                            </div>

                            {/* Category */}
                            <div>
                                <label htmlFor="category_id" className="mb-1 block text-sm font-medium">
                                    Category
                                </label>
                                <select
                                    id="category_id"
                                    value={form.data.category_id}
                                    onChange={(e) => form.setData('category_id', Number(e.target.value))}
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    required
                                >
                                    <option value={0}>Select a category</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.category_id && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.category_id}</p>
                                )}
                                {categories.length === 0 && (
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        No categories available. Create a category first.
                                    </p>
                                )}
                            </div>

                            {/* Price and Duration */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="price" className="mb-1 block text-sm font-medium">
                                        Price (£)
                                    </label>
                                    <input
                                        id="price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={form.data.price}
                                        onChange={(e) => form.setData('price', e.target.value)}
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                        placeholder="25.00"
                                        required
                                    />
                                    {form.errors.price && (
                                        <p className="mt-1 text-sm text-destructive">{form.errors.price}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="duration_minutes" className="mb-1 block text-sm font-medium">
                                        Duration (minutes)
                                    </label>
                                    <input
                                        id="duration_minutes"
                                        type="number"
                                        min="1"
                                        value={form.data.duration_minutes}
                                        onChange={(e) => form.setData('duration_minutes', Number(e.target.value))}
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                        required
                                    />
                                    {form.errors.duration_minutes && (
                                        <p className="mt-1 text-sm text-destructive">{form.errors.duration_minutes}</p>
                                    )}
                                </div>
                            </div>

                            {/* Status */}
                            <div>
                                <label htmlFor="status" className="mb-1 block text-sm font-medium">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    value={form.data.status}
                                    onChange={(e) => form.setData('status', e.target.value as 'active' | 'inactive')}
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                                {form.errors.status && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.status}</p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsCreateOpen(false);
                                        setEditingService(null);
                                        form.reset();
                                        form.clearErrors();
                                    }}
                                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Cancelß
                                </button>

                                <button
                                    type="submit"
                                    disabled={form.processing || categories.length === 0}
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {form.processing ? 'Saving...' : editingService ? 'Update Service' : 'Save Service'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {serviceToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-xl border bg-background p-6 shadow-lg">
                        <h2 className="text-lg font-semibold">Delete Service</h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Are you sure you want to delete "{serviceToDelete.name}"?
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setServiceToDelete(null)}
                                className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={deleteService}
                                className="rounded-lg bg-destructive px-4 py-2 text-sm text-white hover:bg-destructive/90"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

Services.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Services',
            href: '/services',
        },
    ],
};