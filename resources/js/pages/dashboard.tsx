import { Head } from '@inertiajs/react';
import { CalendarPlus, ClipboardList, Plus, Receipt } from 'lucide-react';
import StatCard from '@/components/stat-card';
import { dashboard } from '@/routes';

export default function Dashboard() { 
    return ( 
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Overview of your ServiceFlow operations.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-2 ld:grid-cols-4">
                    <StatCard 
                        title="Total Bookings"
                        value={24}
                    />
                    <StatCard 
                        title="Active Jobs"
                        value={8}
                    />
                    <StatCard 
                        title="Pending Invoices"
                        value={5}
                    />
                    <StatCard 
                        title="Revenue"
                        value="£4,250"
                    />
                </div>

                {/* Main Content */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Recent Bookings */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">Recent Bookings</h2>
                                <p className="text-sm text-muted-foreground">Latest customer bookings</p>
                            </div>
                            <CalendarPlus className="size-5 text-muted-foreground" />
                        </div>

                        <div className="rounded-lg border border-dashed p-8 text-center">
                            <p className="text-sm text-muted-foreground">No recent bookings yet.</p>
                        </div>
                    </div>

                    {/* Active Jobs */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">Active Jobs</h2>
                                <p className="text-sm text-muted-foreground">Jobs currently in progress</p>
                            </div>
                            <CalendarPlus className="size-5 text-muted-foreground" />
                        </div>

                        <div className="rounded-lg border border-dashed p-8 text-center">
                            <p className="text-sm text-muted-foreground">No active jobs yet.</p>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-xl border bg-card p-5">
                    <div className="mb-4">
                        <h2 className="font-semibold">Quick Actions</h2>
                        <p className="text-sm text-muted-foreground">Common ServiceFlow actions</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <button type="button" className="flex items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted">
                            <Plus className="size-5" />
                            <div>
                                <p className="font-medium">Create Booking</p>
                                <p className="text-sm text-muted-foreground">Add a new customer booking</p>
                            </div>
                        </button>

                        <button type="button" className="flex items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted">
                            <ClipboardList className="size-5" />
                            <div>
                                <p className="font-medium">View Jobs</p>
                                <p className="text-sm text-muted-foreground">Manage service jobs</p>
                            </div>
                        </button>

                        <button type="button" className="flex items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted">
                            <Receipt className="size-5" />
                            <div>
                                <p className="font-medium">View Invoices</p>
                                <p className="text-sm text-muted-foreground">Manage customer invoices</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
} 

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
