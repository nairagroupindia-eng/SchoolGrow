import { AppShell } from '@/components/layout/app-shell';
import { StatCard } from '@/components/dashboard/stat-card';

export default function AdminDashboard() {
  return (
    <AppShell>
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Students" value="1,245" />
        <StatCard title="Revenue" value="$152,000" />
        <StatCard title="Attendance" value="94%" />
      </div>
    </AppShell>
  );
}
