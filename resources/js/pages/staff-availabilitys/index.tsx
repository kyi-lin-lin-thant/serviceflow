import { Head } from '@inertiajs/react';
import { Clock, Pencil, Plus, Trash2 } from 'lucide-react';

import { dashboard } from '@/routes';

type Availability = {
    id: number;
    staff: string;
    day: string;
    startTime: string;
    endTime: string;
    status: 'Available' | 'Unavailable';
};

const availability: Availability[] = [
    {
        id: 1,
        staff: 'Alice',
        day: 'Monday',
        startTime: '09:00 AM',
        endTime: '05:00 PM',
        status: 'Available',
    },
    {
        id: 2,
        staff: 'David',
        day: 'Tuesday',
        startTime: '10:00 AM',
        endTime: '06:00 PM',
        status: 'Available',
    },
    {
        id: 3,
        staff: 'Emma',
        day: 'Wednesday',
        startTime: '09:00 AM',
        endTime: '05:00 PM',
        status: 'Unavailable',
    },
    {
        id: 4,
        staff: 'Alice',
        day: 'Thursday',
        startTime: '09:00 AM',
        endTime: '05:00 PM',
        status: 'Available',
    },
];

function getStatusClass(status: Availability['status']) {
    switch (status) {
        case 'Available':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'Unavailable':
            return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }
}

export default function StaffAvailability() {
    return (
        <>
            <Head title="Staff Availability" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Staff Availability
                        </h1>

                        <p className="text-muted-foreground">
                            Manage staff working days and availability.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Add Availability
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Available Staff
                        </p>
                        <p className="mt-2 text-2xl font-semibold">3</p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Working Today
                        </p>
                        <p className="mt-2 text-2xl font-semibold">2</p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Total Schedules
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            {availability.length}
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Staff
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Day
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Start Time
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        End Time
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
                                {availability.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {item.staff}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {item.day}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <Clock className="size-4" />
                                                {item.startTime}
                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {item.endTime}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(item.status)}`}>
                                                {item.status}
                                            </span>                           
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`Edit availability for ${item.staff}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                    aria-label={`Delete availability for ${item.staff}`}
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

StaffAvailability.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Staff Availability',
            href: '/staff-availability',
        },
    ],
};