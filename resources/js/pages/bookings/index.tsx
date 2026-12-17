import { Head, router, useForm } from '@inertiajs/react';
import { Eye, Pencil, Plus, X } from 'lucide-react';
import { useState } from 'react';

import { dashboard } from '@/routes';

type Booking = {
    id: number;
    customer: {
        id: number;
        name: string;
    };
    service: {
        id: number;
        name: string;
    };
    booking_date: string;
    booking_time: string;
    address: string;
    notes: string | null;
    status: 'pending' | 'confirmed' | 'cancelled';
    service_job: {
        status: string;
        started_at: string | null;
        completed_at: string | null;
    } | null;
};

type Customer = {
    id: number;
    name: string;
};

type Service = {
    id: number;
    name: string;
}

type Props = {
    bookings: Booking[];
    customers: Customer[];
    services: Service[];
};

type BookingForm = {
    customer_id: string;
    service_id: string;
    booking_date: string;
    booking_time: string;
    address: string;
    notes: string;
};

function getStatusClass(status: Booking['status']) {
    switch (status) {
        case 'confirmed':
            return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
        
        case 'pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        
        case 'cancelled':
            return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }
}

function formatDate(date: string) {
    const dateOnly = date.slice(0, 10);
    const [year, month, day] = dateOnly.split('-').map(Number);

    return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

function formatTime(time: string) {
    const timeOnly = time.includes('T')
    ? time.split('T')[1].slice(0, 5)
    : time.slice(0, 5);

    return timeOnly;
}

function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export default function Bookings({ bookings, customers, services }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [successMessage, setSuccessMessage] = useState('');

    const { data, setData, post, put, patch, processing, errors, reset } =
        useForm<BookingForm>({
            customer_id: '',
            service_id: '',
            booking_date: '',
            booking_time: '',
            address: '',
            notes: '',
        });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        post('/bookings', {
            onSuccess: () => {
                setIsModalOpen(false);
                setSuccessMessage('Booking created successfully.');
                reset();
            },
        });
    }

    function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!selectedBooking) {
            return;
        }

        put(`/bookings/${selectedBooking.id}`, {
            onSuccess: () => {
                setIsEditModalOpen(false);
                setSelectedBooking(null);
                setSuccessMessage('Booking updated successfully.');
                reset();
            },
        });
    }

    function handleEdit(booking: Booking) {
        setSelectedBooking(booking);

        setData({
            customer_id: String(booking.customer.id),
            service_id: String(booking.service.id),
            booking_date: booking.booking_date.slice(0, 10),
            booking_time: formatTime(booking.booking_time),
            address: booking.address,
            notes: booking.notes ?? '',
        });

        setSuccessMessage('');
        setIsEditModalOpen(true);
    }

    function handleCancel(booking: Booking) {
        setSelectedBooking(booking);
        setIsCancelModalOpen(true);
    }

    function confirmCancel() {
        if (!selectedBooking) return;

        router.patch(
            `/bookings/${selectedBooking.id}/cancel`,
            {},
            {
                onSuccess: () => {
                    setIsCancelModalOpen(false);
                    setSelectedBooking(null);
                    setSuccessMessage('Booking cancelled successfully.');
                },
            },
        );
    }

    function getJobStatusLabel(status: string) {
        switch (status) {
            case 'pending':
                return 'Pending';

            case 'in_progress':
                return 'In Progress';

            case 'completed':
                return 'Completed';

            default:
                return status;
        }
    }

    return (
        <>
            <Head title="Bookings" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Bookings
                        </h1>

                        <p className="text-muted-foreground">
                            Manage customer service bookings.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setSuccessMessage('');
                            setIsModalOpen(true);
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Create Booking
                    </button>
                </div>

                {/* Success Message */}
                {successMessage && (
                    <div role="status" aria-live="polite" className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-900/20 dark:text-green-400">
                        <p>{successMessage}</p>

                        <button
                            type="button"
                            onClick={() => setSuccessMessage('')}
                            aria-label="Dismiss success message"
                            className="rounded-md p-1 hover:bg-green-100 dark:hover:bg-green-900/40"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                )}

                {/* Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Customer
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Service
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Date
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Time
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
                                {bookings.length > 0 ? (
                                    bookings.map((booking) => (
                                        <tr
                                            key={booking.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-medium">
                                                    {booking.customer.name}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-muted-foreground">
                                                {booking.service.name}
                                            </td>

                                            <td className="px-5 py-4 text-sm">
                                                {formatDate(booking.booking_date)}
                                            </td>

                                            <td className="px-5 py-4 text-sm">
                                                {formatTime(booking.booking_time)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                    onClick={() => {
                                                        setSelectedBooking(booking)
                                                        setIsViewModalOpen(true);
                                                    }}
                                                        type="button"
                                                        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                        aria-label={`View booking for ${booking.customer.name}`}
                                                    >
                                                        <Eye className="size-4" />
                                                    </button>

                                                    {booking.status !== 'cancelled' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleEdit(booking)}
                                                            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                            aria-label={`Edit booking for ${booking.customer.name}`}
                                                        >
                                                            <Pencil className="size-4" />
                                                        </button>
                                                    )}

                                                    {booking.status !== 'cancelled' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleCancel(booking)}
                                                            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                            aria-label={`Cancel booking for ${booking.customer.name}`}
                                                        >
                                                            <X className="size-4" />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ): (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted-foreground">
                                            No bookings found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Create Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl border bg-card p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    Create Booking
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Enter the customer booking details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsModalOpen(false);
                                    reset();
                                }}
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                                aria-label="Close modal"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Customer */}
                            <div>
                                <label
                                    htmlFor="customer_id"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Customer
                                </label>

                                <select
                                    id="customer_id"
                                    value={data.customer_id}
                                    onChange={(e) =>
                                        setData('customer_id', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">Select customer</option>
                                    {customers.map((customer) => (
                                        <option
                                            key={customer.id}
                                            value={customer.id}
                                        >
                                            {customer.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.customer_id && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.customer_id}
                                    </p>
                                )}
                            </div>

                            {/* Service */}
                            <div>
                                <label
                                    htmlFor="service_id"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Service
                                </label>

                                <select
                                    id="service_id"
                                    value={data.service_id}
                                    onChange={(e) =>
                                        setData('service_id', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">Select service</option>
                                    {services.map((service) => (
                                        <option
                                            key={service.id}
                                            value={service.id}
                                        >
                                            {service.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.service_id && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.service_id}
                                    </p>
                                )}
                            </div>

                            {/* Date and Time */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="booking_date"
                                        className="mb-1.5 block text-sm font-medium"
                                    >
                                        Booking Date
                                    </label>

                                    <input
                                        id="booking_date"
                                        type="date"
                                        min={getTodayDate()}
                                        value={data.booking_date}
                                        onChange={(e) =>
                                            setData('booking_date', e.target.value)
                                        }
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    />

                                    {errors.booking_date && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.booking_date}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="booking_time"
                                        className="mb-1.5 block text-sm font-medium"
                                    >
                                        Booking Time
                                    </label>

                                    <input
                                        id="booking_time"
                                        type="time"
                                        value={data.booking_time}
                                        onChange={(e) =>
                                            setData('booking_time', e.target.value)
                                        }
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    />

                                    {errors.booking_time && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.booking_time}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label
                                    htmlFor="address"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Address
                                </label>

                                <input
                                    id="address"
                                    type="text"
                                    value={data.address}
                                    onChange={(e) =>
                                        setData('address', e.target.value)
                                    }
                                    placeholder="Enter booking address"
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                />

                                {errors.address && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.address}
                                    </p>
                                )}
                            </div>

                            {/* Notes */}
                            <div>
                                <label
                                    htmlFor="notes"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Notes (Optional)
                                </label>

                                <textarea
                                    id="notes"
                                    rows={3}
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    placeholder="Additional booking information"
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                />

                                {errors.notes && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.notes}
                                    </p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        reset();
                                    }}
                                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Creating...' : 'Create Booking'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Booking Modal */}
            {isEditModalOpen && selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl border bg-card p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    Edit Booking
                                </h2>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Update the customer booking details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsEditModalOpen(false);
                                    setSelectedBooking(null);
                                    reset();
                                }}
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                                aria-label="Close modal"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-4">
                            {/* Customer */}
                            <div>
                                <label
                                    htmlFor="edit_customer_id"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Customer
                                </label>

                                <select
                                    id="edit_customer_id"
                                    value={data.customer_id}
                                    onChange={(e) =>
                                        setData('customer_id', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">Select customer</option>

                                    {customers.map((customer) => (
                                        <option
                                            key={customer.id}
                                            value={customer.id}
                                        >
                                            {customer.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.customer_id && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.customer_id}
                                    </p>
                                )}
                            </div>

                            {/* Service */}
                            <div>
                                <label
                                    htmlFor="edit_service_id"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Service
                                </label>

                                <select
                                    id="edit_service_id"
                                    value={data.service_id}
                                    onChange={(e) =>
                                        setData('service_id', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">Select service</option>

                                    {services.map((service) => (
                                        <option
                                            key={service.id}
                                            value={service.id}
                                        >
                                            {service.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.service_id && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.service_id}
                                    </p>
                                )}
                            </div>

                            {/* Date and Time */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="edit_booking_date"
                                        className="mb-1.5 block text-sm font-medium"
                                    >
                                        Booking Date
                                    </label>

                                    <input
                                        id="edit_booking_date"
                                        type="date"
                                        min={getTodayDate()}
                                        value={data.booking_date}
                                        onChange={(e) =>
                                            setData('booking_date', e.target.value)
                                        }
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    />

                                    {errors.booking_date && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.booking_date}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="edit_booking_time"
                                        className="mb-1.5 block text-sm font-medium"
                                    >
                                        Booking Time
                                    </label>

                                    <input
                                        id="edit_booking_time"
                                        type="time"
                                        value={data.booking_time}
                                        onChange={(e) =>
                                            setData('booking_time', e.target.value)
                                        }
                                        className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                    />

                                    {errors.booking_time && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.booking_time}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label
                                    htmlFor="edit_address"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Address
                                </label>

                                <input
                                    id="edit_address"
                                    type="text"
                                    value={data.address}
                                    onChange={(e) =>
                                        setData('address', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                />

                                {errors.address && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.address}
                                    </p>
                                )}
                            </div>

                            {/* Notes */}
                            <div>
                                <label
                                    htmlFor="edit_notes"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Notes (Optional)
                                </label>

                                <textarea
                                    id="edit_notes"
                                    rows={3}
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                                />

                                {errors.notes && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.notes}
                                    </p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditModalOpen(false);
                                        setSelectedBooking(null);
                                        reset();
                                    }}
                                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Updating...' : 'Update Booking'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* View Booking Modal */}
            {isViewModalOpen && selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl border bg-card p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    Booking Details
                                </h2>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    View booking and job information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsViewModalOpen(false);
                                    setSelectedBooking(null);
                                }}
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                                aria-label="Close modal"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Customer
                                </p>
                                <p className="font-medium">
                                    {selectedBooking.customer.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Service
                                </p>
                                <p className="font-medium">
                                    {selectedBooking.service.name}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Booking Date
                                    </p>
                                    <p className="font-medium">
                                        {formatDate(selectedBooking.booking_date)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Booking Time
                                    </p>
                                    <p className="font-medium">
                                        {formatTime(selectedBooking.booking_time)}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Address
                                </p>
                                <p className="font-medium">
                                    {selectedBooking.address}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Notes
                                </p>
                                <p className="font-medium">
                                    {selectedBooking.notes || 'No notes'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Booking Status
                                </p>

                                <span
                                    className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(
                                        selectedBooking.status,
                                    )}`}
                                >
                                    {selectedBooking.status}
                                </span>
                            </div>

                            <div className="border-t pt-4">
                                <h3 className="mb-3 font-semibold">
                                    Job Information
                                </h3>

                                {selectedBooking.service_job ? (
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Job Status
                                            </p>
                                            <p className="font-medium">
                                                {getJobStatusLabel(selectedBooking.service_job.status)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Started At
                                            </p>
                                            <p className="font-medium">
                                                {selectedBooking.service_job.started_at
                                                    ? new Date(
                                                        selectedBooking.service_job.started_at,
                                                    ).toLocaleString('en-GB')
                                                    : 'Not started'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Completed At
                                            </p>
                                            <p className="font-medium">
                                                {selectedBooking.service_job.completed_at
                                                    ? new Date(
                                                        selectedBooking.service_job.completed_at,
                                                    ).toLocaleString('en-GB')
                                                    : 'Not completed'}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        No job has been created for this booking yet.
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-6">
                            {!selectedBooking.service_job &&
                                selectedBooking.status !== 'cancelled' && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            router.post(
                                                `/bookings/${selectedBooking.id}/service-job`,
                                                {},
                                                {
                                                    onSuccess: () => {
                                                        setIsViewModalOpen(false);
                                                        setSelectedBooking(null);
                                                        setSuccessMessage(
                                                            'Service job created successfully.',
                                                        );
                                                    },
                                                },
                                            );
                                        }}
                                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                                    >
                                        Create Service Job
                                    </button>
                                )}

                            <button
                                type="button"
                                onClick={() => {
                                    setIsViewModalOpen(false);
                                    setSelectedBooking(null);
                                }}
                                className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Cancel Booking Modal */}
            {isCancelModalOpen && selectedBooking && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="w-full max-w-md rounded-lg bg-background p-6 shadow-lg">
                    <h2 className="text-lg font-semibold">
                        Cancel Booking
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Are you sure you want to cancel the booking for{' '}
                        <span className="font-medium text-foreground">
                            {selectedBooking.customer.name}
                        </span>
                        ?
                    </p>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setIsCancelModalOpen(false);
                                setSelectedBooking(null);
                            }}
                            className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Keep Booking
                        </button>

                        <button
                            type="button"
                            onClick={confirmCancel}
                            disabled={processing}
                            className="rounded-md bg-destructive px-4 py-2 text-sm text-destructive-foreground disabled:opacity-50 text-muted-foreground transition-colors hover:bg-destructive/80"
                        >
                            {processing ? 'Cancelling...' : 'Cancel Booking'}
                        </button>
                    </div>
                </div>
            </div>
        )}
        </>
    );
}

Bookings.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Bookings',
            href: '/bookings',
        }, 
    ]
}