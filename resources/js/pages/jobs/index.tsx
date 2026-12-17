import { Head, router } from '@inertiajs/react';
import { Check, Eye, Play } from 'lucide-react';

import { dashboard } from '@/routes';

type JobStatus = 'pending' | 'in_progress' | 'completed';

type Staff = {
    id: number;
    name: string;
};

type JobAssignment = {
    id: number;
    staff: Staff;
    status: 'pending' | 'accepted' | 'unassigned';
    assigned_at: string | null;
}

type Job = {
    id: number;
    booking: {
        id: number;
        booking_date: string;
        booking_time: string;
        customer: {
            id: number;
            name: string;
        };
        service: {
            id: number;
            name: string;
        };
    };
    status: JobStatus;
    started_at: string | null;
    completed_at: string | null;
    job_assignments: JobAssignment[];
};

type Props = {
    jobs: Job[];
    staff: Staff[];
};

function getStatusLabel(status: JobStatus) {
    switch (status) {
        case 'pending':
            return 'Pending';
        
        case 'in_progress':
            return 'In Progress';
        
        case 'completed':
            return 'Completed';
    }
}

function getStatusClass(status: JobStatus) {
    switch (status) {
        case 'in_progress':
            return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';

        case 'pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';

        case 'completed':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    }
}

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

function formatTime(time: string) {
    return time.slice(0, 5);
}

export default function Jobs({ jobs = [], staff = [] }: Props) {
    function handleStart(job: Job) {
        router.patch(`/service-jobs/${job.id}/start`);
    }

    function handleComplete(job: Job) {
        router.patch(`/service-jobs/${job.id}/complete`);
    }

    function handleAssign(job: Job, staffId: number) {
        router.post(`/service-jobs/${job.id}/assign`, {
            staff_id: staffId,
        });
    }

    function handleUnassign(assignmentId: number) {
        router.patch(`/job-assignments/${assignmentId}/unassign`);
    }

    return (
        <>
            <Head title="Service Jobs" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Service Jobs
                    </h1>

                    <p className="text-muted-foreground">
                        Manage and track service jobs.
                    </p>
                </div>

                {/* Jobs Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Booking
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Customer
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Service
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Scheduled Date
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Staff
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
                                {jobs.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-5 py-10 text-center text-sm text-muted-foreground"
                                        >
                                            No service jobs found.
                                        </td>
                                    </tr>
                                ) : (
                                    jobs.map((job) => (
                                        <tr
                                            key={job.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-medium">
                                                    BK-{job.booking.id}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-sm">
                                                {job.booking.customer.name}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-muted-foreground">
                                                {job.booking.service.name}
                                            </td>

                                            <td className="px-5 py-4 text-sm">
                                                <div>
                                                    {formatDate(
                                                        job.booking
                                                            .booking_date,
                                                    )}
                                                </div>

                                                <div className="text-muted-foreground">
                                                    {formatTime(
                                                        job.booking
                                                            .booking_time,
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm">
    <div className="min-w-[180px] space-y-2">
        {job.job_assignments.length > 0 ? (
            job.job_assignments.map((assignment) => (
                <div
                    key={assignment.id}
                    className="flex items-center justify-between gap-3 rounded-md border bg-muted/30 px-3 py-2"
                >
                    <span className="font-medium">
                        {assignment.staff.name}
                    </span>

                    <button
                        type="button"
                        onClick={() => handleUnassign(assignment.id)}
                        className="text-xs font-medium text-destructive hover:underline"
                    >
                        Unassign
                    </button>
                </div>
            ))
        ) : (
            <span className="inline-flex rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                Unassigned
            </span>
        )}

        {job.status !== 'completed' && (
            <select
                defaultValue=""
                onChange={(event) => {
                    const staffId = Number(event.target.value);

                    if (staffId) {
                        handleAssign(job, staffId);
                        event.target.value = '';
                    }
                }}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
                <option value="">+ Assign staff</option>

                {staff
                    .filter(
                        (member) =>
                            !job.job_assignments.some(
                                (assignment) =>
                                    assignment.staff.id === member.id,
                            ),
                    )
                    .map((member) => (
                        <option key={member.id} value={member.id}>
                            {member.name}
                        </option>
                    ))}
            </select>
        )}
    </div>
</td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(job.status)}`}
                                                >
                                                    {getStatusLabel(job.status)}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                        aria-label={`View job BK-${job.booking.id}`}
                                                    >
                                                        <Eye className="size-4" />
                                                    </button>

                                                    {job.status ===
                                                        'pending' && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleStart(
                                                                    job,
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                                                        >
                                                            <Play className="size-3.5" />
                                                            Start
                                                        </button>
                                                    )}

                                                    {job.status ===
                                                        'in_progress' && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleComplete(
                                                                    job,
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                                                        >
                                                            <Check className="size-3.5" />
                                                            Complete
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

Jobs.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Service Jobs',
            href: '/jobs',
        },
    ],
};