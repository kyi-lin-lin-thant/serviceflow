import { Head } from '@inertiajs/react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';

import { dashboard } from '@/routes';

type Payment = {
    id: number;
    paymentNumber: string;
    invoice: string;
    customer: string;
    amount: string;
    method: 'Card' | 'Bank Transfer' | 'Cash';
    paymentDate: string;
    status: 'Completed' | 'Pending' | 'Failed' | 'Refunded';
};

const payments: Payment[] = [
    {
        id: 1,
        paymentNumber: 'PAY-001',
        invoice: 'INV-001',
        customer: 'John Smith',
        amount: '£120.00',
        method: 'Card',
        paymentDate: '06 Oct 2026',
        status: 'Completed',
    },
    {
        id: 2,
        paymentNumber: 'PAY-002',
        invoice: 'INV-002',
        customer: 'Sarah Johnson',
        amount: '£250.00',
        method: 'Bank Transfer',
        paymentDate: '07 Oct 2026',
        status: 'Pending',
    },
    {
        id: 3,
        paymentNumber: 'PAY-003',
        invoice: 'INV-003',
        customer: 'Michael Brown',
        amount: '£480.00',
        method: 'Card',
        paymentDate: '08 Oct 2026',
        status: 'Failed',
    },
    {
        id: 4,
        paymentNumber: 'PAY-004',
        invoice: 'INV-004',
        customer: 'Emily Davis',
        amount: '£150.00',
        method: 'Cash',
        paymentDate: '09 Oct 2026',
        status: 'Completed',
    },
];

function getStatusClass(status: Payment['status']) {
    switch (status) {
        case 'Completed':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'Pending':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Failed':
            return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
        case 'Refunded':
            return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
    }
}

export default function Payments() {
    return (
        <>
            <Head title="Payments" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Payments
                        </h1>

                        <p className="text-muted-foreground">
                            Track customer payments and transaction status.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <Plus className="size-4" />
                        Record Payment
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Total Payments
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            {payments.length}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Completed
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            £270.00
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Pending
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                            £250.00
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Payment
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Invoice
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Customer
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Amount
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Method
                                    </th>
                                    <th className="px-5 py-3 text-left text-sm font-medium">
                                        Payment Date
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
                                {payments.map((payment) => (
                                    <tr 
                                        key={payment.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {payment.paymentNumber}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {payment.invoice}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {payment.customer}
                                        </td>

                                        <td className="px-5 py-4 text-sm font-medium">
                                            {payment.amount}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-muted-foreground">
                                            {payment.method}
                                        </td>

                                        <td className="px-5 py-4 text-sm">
                                            {payment.paymentDate}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(payment.status)}`}>
                                                {payment.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="">
                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`View ${payment.paymentNumber}`}
                                                >
                                                    <Eye className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                    aria-label={`Edit ${payment.paymentNumber}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                    aria-label={`Delete ${payment.paymentNumber}`}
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

Payments.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Payments',
            href: '/payments',
        },
    ],
};