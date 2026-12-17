import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';

import { dashboard } from '@/routes'; 

type Category = {
    id: number;
    name: string;
    description: string;
    services_count: number;
    status: 'active' | 'inactive';
};

type Props = {
    serviceCategories: Category[];
    flash?: {
        success?: string;
        error?: string;
    };
};

export default function ServiceCategories({serviceCategories, flash,}: Props) {
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const form = useForm({
        name: '',
        description: '',
        status: 'active' as 'active' | 'inactive',
    });

    function openCreateModal() {
        setEditingCategory(null);
        form.reset();
        form.clearErrors();
        setIsModalOpen(true);
    }

    function openEditModal(category: Category) {
        setEditingCategory(category);
        form.setData({
             name: category.name,
             description: category.description ?? '',
             status: category.status,
        });
        form.clearErrors();
        setIsModalOpen(true);
    }

    function submitCategory(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const message = editingCategory
            ? 'Category updated successfully.'
            : 'Category created successfully.';

        const options = {
            onSuccess: () => {
                form.reset();
                form.clearErrors();
                setIsModalOpen(false);
                setEditingCategory(null);
                setSuccessMessage(message);
            },
        };

        if (editingCategory) {
            form.put(`/service-categories/${editingCategory.id}`, options);
        } else {
            form.post('/service-categories', options);
        }
    }

    function deleteCategory() {
        if (!categoryToDelete) return;

        router.delete(`/service-categories/${categoryToDelete.id}`, {
            onSuccess: () => {
                setCategoryToDelete(null);
                setSuccessMessage('Service Category deleted successfully.')
            },
        });
    }

    return (
        <>
            <Head title="Categories" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {(successMessage || flash?.success || flash?.error) && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-900/20 dark:text-green-400"
                    >
                        <p>{successMessage || flash?.success || flash?.error}</p>
                        <button
                            type="button"
                            onClick={() => setSuccessMessage(null)}
                            aria-label="Dismiss message"
                            className="rounded-md p-1 hover:bg-green-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                )}


                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Categories
                        </h1>

                        <p className="text-muted-foreground">
                            Organise your services into categories.
                        </p>
                    </div>

                    <button
                        type="button" 
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Add Category
                    </button>
                </div>

                {/* Categories Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Category
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Description
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Services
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
                                {serviceCategories.map((category) => (
                                    <tr
                                        key={category.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {category.name}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {category.description}
                                        </td>
                                        <td className="px-5 py-4">
                                            {category.services_count}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                                                category.status === 'active'
                                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                                            }`}>
                                                {category.status === 'active' ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(category)}
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`Edit ${category.name}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setCategoryToDelete(category)}
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                    aria-label={`Delete ${category.name}`}
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {serviceCategories.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted-foreground">
                                            No categories found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl border bg-background p-6 shadow-lg">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    {editingCategory ? 'Edit Category' : 'Add Category'}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    {editingCategory
                                        ? 'Update category details.'
                                        : 'Enter the details of your new category.'}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsModalOpen(false);
                                    setEditingCategory(null);
                                    form.reset();
                                    form.clearErrors();
                                }}
                                aria-label="Close form"
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <form onSubmit={submitCategory} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="mb-1 block text-sm font-medium">
                                    Category Name
                                </label>
                                <input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    required
                                />
                                {form.errors.name && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.name}</p>
                                )}
                            </div>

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
                                />
                                {form.errors.description && (
                                    <p className="mt-1 text-sm text-destructive">{form.errors.description}</p>
                                )}
                            </div>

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

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        setEditingCategory(null);
                                        form.reset();
                                        form.clearErrors();
                                    }}
                                    className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                                >
                                    {form.processing
                                        ? 'Saving...'
                                        : editingCategory
                                          ? 'Update Category'
                                          : 'Save Category'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {categoryToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-xl border bg-background p-6 shadow-lg">
                        <h2 className="text-lg font-semibold">Delete Category</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Are you sure you want to delete "{categoryToDelete.name}"?
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setCategoryToDelete(null)}
                                className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={deleteCategory}
                                className="rounded-lg bg-destructive px-4 py-2 text-sm text-white hover:bg-destructive/90"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

ServiceCategories.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Categories',
            href: '/service-categories',
        },
    ],
};

