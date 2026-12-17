import { Head, router } from '@inertiajs/react';
import { Eye, Pencil, Plus, UserX } from 'lucide-react';
import { useState} from 'react';

import { dashboard } from '@/routes';

type Staff = {
    id: number;
    name: string;
};

type Assignment = {
    id: number;
    job: {
        id: number;
        status: 'pending' | 'in_progress' | 'completed';
        booking: {
            id: number;
            customer: {
                id: number;
                name: string;
            };
            service: {
                id: number;
                name: string;
            };
        };
    }
    staff: Staff;
    assigned_at: string | null;
    accepted_at: string | null;
    unassigned_at: string | null;
    status: 'pending' | 'accepted' | 'unassigned';
};

type Props = {
    assignments?: Assignment[];
    staff?: Staff[];
};

function getStatusLabel(status: Assignment['status']) {
    switch (status) {
        case 'pending':
            return 'Assigned';

        case 'accepted':
            return 'Accepted';

        case 'unassigned':
            return 'Unassigned';
    }
}

function getStatusClass(status: Assignment['status']) {
    switch (status) {
        case 'pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';

        case 'accepted':
            return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';

        case 'unassigned':
            return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }
}

function formatDate(date: string | null) {
    if (!date) {
        return '-';
    }

    return new Date(date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

export default function JobAssignments({
    assignments = [],
    staff = [],
}: Props) {
    const [selectedAssignment, setSelectedAssignment] =
        useState<Assignment | null>(null);

    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);

    const [selectedStaffId, setSelectedStaffId] = useState<number | ''>('');

    const handleView = (assignment: Assignment) => {
        setSelectedAssignment(assignment);
        setIsViewModalOpen(true);
    };

    const handleReassign = (assignment: Assignment) => {
        setSelectedAssignment(assignment);
        setSelectedStaffId(assignment.staff.id);
        setIsReassignModalOpen(true);
    };

    // success and error messages
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleUnassign = (assignment: Assignment) => {
        if (
            !confirm(
                `Are you sure you want to unassign ${assignment.staff.name} from this job?`,
            )
        ) {
            return;
        }

        setSuccessMessage('');
        setErrorMessage('');

        router.patch(
            `/job-assignments/${assignment.id}/unassign`,
            {},
            {
                preserveScroll: true,
                
                onSuccess: () => {
                    setSuccessMessage('Staff unassigned successfully.');
                },
                onError: (errors) => {
                    setErrorMessage(errors.assignment ?? 'Unable to unassign staff. Please try again.');
                },
            },
        );
    };

    const handleSaveReassignment = () => {
        if (!selectedAssignment || !selectedStaffId) {
            return;
        }

        if (selectedStaffId === selectedAssignment.staff.id) {
            setErrorMessage('Please select a different staff member.');
            return;
        }

        setSuccessMessage('');
        setErrorMessage('');

        router.patch(
            `/job-assignments/${selectedAssignment.id}/reassign`,
            {
                staff_id: selectedStaffId,
            },
            {
                preserveScroll: true,

                onSuccess: () => {
                    setIsReassignModalOpen(false);
                    setSelectedAssignment(null);
                    setSelectedStaffId('');
                    setSuccessMessage('Staff reassigned successfully.');
                },

                onError: (errors) => {
                    setErrorMessage(
                        errors.assignment ?? 'Unable to reassign staff.',
                    );
                },
            },
        );
    };

    return (
        <>
            <Head title="Job Assignments" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Job Assignments
                        </h1>

                        <p className="text-muted-foreground">
                            Assign service jobs to staff members.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Assign Staff
                    </button>
                </div>

                {/* Success & Error Messages */}
                {successMessage && (
                    <div role="status" className="mb-4 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                        {successMessage}
                    </div>
                )}

                {errorMessage && (
                    <div role="alert" className="mb-4 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                        {errorMessage}
                    </div>
                )}

                {/* Assignments Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Job
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Customer
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Service
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Staff
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Assigned Date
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
                                {assignments.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-5 py-10 text-center text-sm text-muted-foreground"
                                        >
                                            No job assignments found.
                                        </td>
                                    </tr>
                                ) : (
                                    assignments.map((assignment) => (
                                    <tr 
                                        key={assignment.id} 
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                JOB-{String(assignment.job.id,).padStart(3, '0')}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {assignment.job.booking.customer.name}
                                        </td>

                                        <td className="px-5 py-4 text-muted-foreground">
                                            {assignment.job.booking.service.name}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {assignment.staff.name}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {formatDate(assignment.assigned_at)}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(assignment.status,)}`}>
                                                {getStatusLabel(assignment.status)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                {/* View */}
                                                <button
                                                    type="button"
                                                    onClick={() => handleView(assignment)}
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`View assignment JOB-${String(assignment.job.id).padStart(3, '0')}`}
                                                >
                                                    <Eye className="size-4" />
                                                </button>

                                                {/* Reassign and Unassign */}
                                                {assignment.status !== 'unassigned' &&
                                                    assignment.job.status !== 'completed' && (
                                                        <>
                                                            {/* Reassign */}
                                                            <button
                                                                type="button"
                                                                onClick={() => handleReassign(assignment)}
                                                                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                                aria-label={`Reassign JOB-${String(assignment.job.id).padStart(3, '0')}`}
                                                            >
                                                                <Pencil className="size-4" />
                                                            </button>

                                                            {/* Unassign */}
                                                            <button
                                                                type="button"
                                                                onClick={() => handleUnassign(assignment)}
                                                                className="rounded-md border p-2 text-destructive hover:bg-destructive/10"
                                                                aria-label={`Unassign JOB-${String(assignment.job.id).padStart(3, '0')}`}
                                                            >
                                                                <UserX className="size-4" />
                                                            </button>
                                                        </>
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

            {/* View Modal */}
            {isViewModalOpen && selectedAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-background p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Assignment Details
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    JOB-
                                    {String(
                                        selectedAssignment.job.id,
                                    ).padStart(3, '0')}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsViewModalOpen(false);
                                    setSelectedAssignment(null);
                                }}
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                Close
                            </button>
                        </div>

                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="text-muted-foreground">
                                    Customer
                                </p>
                                <p className="font-medium">
                                    {
                                        selectedAssignment.job.booking
                                            .customer.name
                                    }
                                </p>
                            </div>

                            <div>
                                <p className="text-muted-foreground">
                                    Service
                                </p>
                                <p className="font-medium">
                                    {
                                        selectedAssignment.job.booking.service
                                            .name
                                    }
                                </p>
                            </div>

                            <div>
                                <p className="text-muted-foreground">Staff</p>
                                <p className="font-medium">
                                    {selectedAssignment.staff.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-muted-foreground">
                                    Assignment Status
                                </p>

                                <span
                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(
                                        selectedAssignment.status,
                                    )}`}
                                >
                                    {getStatusLabel(
                                        selectedAssignment.status,
                                    )}
                                </span>
                            </div>

                            <div>
                                <p className="text-muted-foreground">
                                    Assigned Date
                                </p>

                                <p className="font-medium">
                                    {formatDate(
                                        selectedAssignment.assigned_at,
                                    )}
                                </p>
                            </div>

                            <div>
                                <p className="text-muted-foreground">
                                    Job Status
                                </p>

                                <p className="font-medium capitalize">
                                    {selectedAssignment.job.status.replace(
                                        '_',
                                        ' ',
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Reassign Modal */}
            {isReassignModalOpen && selectedAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-xl bg-background p-6 shadow-xl">
                        <div className="mb-5">
                            <h2 className="text-lg font-semibold">
                                Reassign Staff
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                Select a different staff member for this job.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Staff
                                </label>

                                <select
                                    value={selectedStaffId}
                                    onChange={(event) =>
                                        setSelectedStaffId(
                                            Number(event.target.value),
                                        )
                                    }
                                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">
                                        Select staff...
                                    </option>

                                    {staff.map((member) => (
                                        <option
                                            key={member.id}
                                            value={member.id}
                                        >
                                            {member.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsReassignModalOpen(false);
                                        setSelectedAssignment(null);
                                        setSelectedStaffId('');
                                    }}
                                    className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSaveReassignment}
                                    disabled={!selectedStaffId}
                                    className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Reassign
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

JobAssignments.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Job Assignments',
            href: '/job-assignments',
        },
    ],
};