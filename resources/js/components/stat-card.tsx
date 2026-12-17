type StatCardProps = {
    title: string;
    value: string | number;
};

export default function StatCard({ title, value }: StatCardProps) {
    return (
        <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-2 text-2xl font-semibold">{value}</p>
        </div>
    );
}