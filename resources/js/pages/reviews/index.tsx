import { Head } from '@inertiajs/react';
import { Eye, Pencil, Plus, Star, Trash2 } from 'lucide-react';

import { dashboard } from '@/routes';

type Review = {
    id: number;
    customer: string;
    service: string;
    job: string;
    rating: number;
    comment: string;
    date: string;
    status: 'Published' | 'Pending' | 'Hidden';
};

const reviews: Review[] = [
    {
        id: 1,
        customer: 'John Smith',
        service: 'House Cleaning',
        job: 'JOB-001',
        rating: 5,
        comment: 'Excellent service. Very professional and thorough.',
        date: '06 Oct 2026',
        status: 'Published',
    },
    {
        id: 2,
        customer: 'Sarah Johnson',
        service: 'Deep Cleaning',
        job: 'JOB-002',
        rating: 4,
        comment: 'Great cleaning service and friendly staff.',
        date: '07 Oct 2026',
        status: 'Published',
    },
    {
        id: 3,
        customer: 'Michael Brown',
        service: 'Office Cleaning',
        job: 'JOB-003',
        rating: 3,
        comment: 'Good overall, but the service took longer than expected.',
        date: '08 Oct 2026',
        status: 'Pending',
    },
    {
        id: 4,
        customer: 'Emily Davis',
        service: 'House Cleaning',
        job: 'JOB-004',
        rating: 5,
        comment: 'Very happy with the result. Would book again.',
        date: '09 Oct 2026',
        status: 'Published',
    },
];

function getStatusClass(status: Review['status']) {
    switch (status) {
        case 'Published':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'Pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Hidden':
            return 'bg-muted text-muted-foreground';
    }
}

function Rating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => {
                const isFilled = index < rating;
                
                return (
                    <Star
                        key={index}
                        className= {`size-4 ${
                            isFilled
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground'
                        }`}
                    />
                );
            })}
        </div>
    );
}

export default function Reviews() {
    return (
        <>
            <Head title="Reviews" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Reviews
                        </h1>

                        <p className="text-muted-foreground">
                            Manage customer feedback and service ratings.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Add Review
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Total Reviews
                        </p>

                        <p className="mt-2 text-2xl font-semibold">
                            {reviews.length}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Average Rating
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                            <p className="text-2xl font-semibold">4.3</p>
                            <Star className="size-5 fill-yellow-400 text-yellow-400" />
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Pending Reviews
                        </p>

                        <p className="mt-2 text-2xl font-semibold">
                            {
                                reviews.filter(
                                    (review) => review.status === 'Pending',
                                ).length
                            }
                        </p>
                    </div>
                </div>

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
                                        Job
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Rating
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Comment
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Date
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
                                {reviews.map((review) => (
                                    <tr
                                        key={review.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {review.customer}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {review.service}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {review.job}
                                        </td>

                                        <td className="px-5 py-4">
                                            <Rating rating={review.rating} />
                                        </td>

                                        <td className="max-w-xs px-5 py-4 text-sm text-muted-foreground">
                                            <p className="truncate">
                                                {review.comment}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {review.date}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(review.status)}`}
                                            >
                                                {review.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`View review from ${review.customer}`}
                                                >
                                                    <Eye className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`Edit review from ${review.customer}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                    aria-label={`Delete review from ${review.customer}`}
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
        </>
    );
}

Reviews.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Reviews',
            href: '/reviews',
        },
    ],
};