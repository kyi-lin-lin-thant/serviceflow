import { Head, useForm } from '@inertiajs/react';

type Staff = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    created_at: string;
};

type Props = {
    staff: Staff[];
};

export default function StaffIndex({ staff }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/staff', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <>
            <Head title="Staff Management" />

            <div className="space-y-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold">Staff Management</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage your team members.
                    </p>
                </div>

                {/* Add Staff Form */}
                <div className="rounded-lg border p-5">
                    <h2 className="mb-4 text-lg font-semibold">Add New Staff</h2>

                    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm">Name</label>
                            <input
                                className="w-full rounded-md border px-3 py-2"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm">Email</label>
                            <input
                                type="email"
                                className="w-full rounded-md border px-3 py-2"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm">Phone</label>
                            <input
                                className="w-full rounded-md border px-3 py-2"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                            />
                            {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm">Password</label>
                            <input
                                type="password"
                                className="w-full rounded-md border px-3 py-2"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Add Staff'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Staff List */}
                <div className="overflow-hidden rounded-lg border">
                    <div className="border-b p-5">
                        <h2 className="font-semibold">Staff Members ({staff.length})</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Phone</th>
                                </tr>
                            </thead>

                            <tbody>
                                {staff.length > 0 ? (
                                    staff.map((member) => (
                                        <tr key={member.id} className="border-t">
                                            <td className="p-4 font-medium">{member.name}</td>
                                            <td className="p-4">{member.email}</td>
                                            <td className="p-4">{member.phone || '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="p-6 text-center text-muted-foreground">
                                            No staff members found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}