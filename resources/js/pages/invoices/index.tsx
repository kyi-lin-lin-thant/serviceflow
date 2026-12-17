import { Head } from '@inertiajs/react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';

import { dashboard } from '@/routes';

type Invoice = {
    id: number;
    invoiceNumber: string;
    customer: string;
    service: string;
    amount: string;
    issueDate: string;
    dueDate: string;
    status: 'Draft' | 'Pending' | 'Paid' | 'Overdue';
};

const invoices: Invoice[] = [
    {
        id: 1,
        invoiceNumber: 'INV-001',
        customer: 'John Smith',
        service: 'House Cleaning',
        amount: '£120.00',
        issueDate: '06 Oct 2026',
        dueDate: '13 Oct 2026',
        status: 'Paid',
    },
    {
        id: 2,
        invoiceNumber: 'INV-002',
        customer: 'Sarah Johnson',
        service: 'Deep Cleaning',
        amount: '£250.00',
        issueDate: '07 Oct 2026',
        dueDate: '14 Oct 2026',
        status: 'Pending',
    },
    {
        id: 3,
        invoiceNumber: 'INV-003',
        customer: 'Michael Brown',
        service: 'Office Cleaning',
        amount: '£480.00',
        issueDate: '08 Oct 2026',
        dueDate: '15 Oct 2026',
        status: 'Overdue',
    },
    {
        id: 4,
        invoiceNumber: 'INV-004',
        customer: 'Emily Davis',
        service: 'House Cleaning',
        amount: '£150.00',
        issueDate: '09 Oct 2026',
        dueDate: '16 Oct 2026',
        status: 'Draft',
    },
];

function getStatusClass(status: Invoice['status']) {
    switch (status) {
        case 'Draft':
            return 'bg-muted text-muted-foreground';
        case 'Pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Paid':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'Overdue':
            return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }
}

export default function Invoices() {
    return (
        <>
            <Head title="Invoices" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Invoices
                        </h1>
                        <p className="text-muted-foreground">
                            Manage customer invoices and payment status.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Create Invoice
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Total Invoices
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            {invoices.length}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Pending Payment
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            £400.00
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Paid
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            £120.00
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Invoice
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Customer
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Service
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Amount
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Issue Date
                                    </th>

                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Due Date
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
                                {invoices.map((invoice) => (
                                    <tr
                                        key={invoice.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {invoice.invoiceNumber}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {invoice.customer}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {invoice.service}
                                        </td>

                                        <td className="px-5 py-4 text-sm font-medium">
                                            {invoice.amount}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {invoice.issueDate}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {invoice.dueDate}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(invoice.status)}`}>
                                                {invoice.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground
                                                    aria-label={`View ${invoice.invoiceNumber}`}"
                                                >
                                                    <Eye className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground
                                                    aria-label={`Edit ${invoice.invoiceNumber}`}"
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive
                                                    aria-label={`Delete ${invoice.invoiceNumber}`}"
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

Invoices.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Invoices',
            href: '/invoices',
        },
    ],
};