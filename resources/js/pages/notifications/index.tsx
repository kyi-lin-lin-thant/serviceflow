import { Head } from '@inertiajs/react';
import { Bell, Check, CheckCheck, ClipboardList, CreditCard, FileText, Trash2 } from 'lucide-react';

import { dashboard } from '@/routes';

type Notification = {
    id: number;
    title: string;
    message: string;
    type: 'Booking' | 'Job' | 'Payment' | 'Invoice';
    time: string;
    read: boolean;
};

const notifications: Notification[] = [
    {
        id: 1,
        title: 'New booking received',
        message: 'John Smith created a new House Cleaning booking.',
        type: 'Booking',
        time: '10 minutes ago',
        read: false,
    },
    {
        id: 2,
        title: 'Job assignment accepted',
        message: 'Alice accepted assignment JOB-001.',
        type: 'Job',
        time: '1 hour ago',
        read: false,
    },
    {
        id: 3,
        title: 'Payment received',
        message: 'Payment of £120.00 was received for INV-001.',
        type: 'Payment',
        time: '3 hours ago',
        read: true,
    },
    {
        id: 4,
        title: 'Invoice overdue',
        message: 'Invoice INV-003 is now overdue.',
        type: 'Invoice',
        time: 'Yesterday',
        read: true,
    },
];

function getNotificationIcon(type: Notification['type']) {
    switch (type) {
        case 'Booking':
            return ClipboardList;
        case 'Job':
            return Check;
        case 'Payment':
            return CreditCard;
        case 'Invoice':
            return FileText;
    }
}

export default function Notifications() {
    const unreadCount = notifications.filter(
        (notification) => !notification.read,
    ).length;

    return (
        <>
            <Head title="Notifications" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                Notifications
                            </h1>

                            {unreadCount > 0 && (
                                <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                                    {unreadCount} new
                                </span>
                            )}
                        </div>

                        <p className="text-muted-foreground">
                            Stay updated with your ServiceFlow activity.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                    >
                        <CheckCheck className="size-4" />
                        Mark All as Read
                    </button>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="divide-y">
                        {notifications.map((notification) => {
                            const Icon = getNotificationIcon(
                                notification.type,
                            );

                            return (
                                <div
                                    key={notification.id}
                                    className={`flex gap-4 p-5 transition-colors hover:bg-muted/30 ${
                                        !notification.read ? 'bg-muted/20' : ''
                                    }`}
                                >
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                                        <Icon className="size-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                                            <h2 className="font-medium">
                                                {notification.title}
                                            </h2>

                                            <span className="text-xs text-muted-foreground">
                                                {notification.time}
                                            </span>
                                        </div>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {notification.message}
                                        </p>

                                        <div className="mt-3 flex items-center gap-3">
                                            {!notification.read && (
                                                <button
                                                    type="button"
                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                                                >
                                                    <Check className="size-3.5" />
                                                    Mark as read
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-destructive"
                                            >
                                                <Trash2 className="size-3.5" />
                                                Delete
                                            </button>
                                        </div>
                                    </div>

                                    {!notification.read && (
                                        <div className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {notifications.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border bg-card p-12 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                            <Bell className="size-6 text-muted-foreground" />
                        </div>

                        <h2 className="mt-4 font-medium">
                            No notifications
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            You are all caught up.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}

Notifications.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Notifications',
            href: '/notifications',
        },
    ],
};