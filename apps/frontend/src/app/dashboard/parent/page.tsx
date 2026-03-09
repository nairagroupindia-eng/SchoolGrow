import { AppShell } from '@/components/layout/app-shell';

export default function ParentDashboard() {
  return (
    <AppShell>
      <h2 className="text-2xl font-bold">Parent Dashboard</h2>
      <ul className="mt-4 list-disc pl-5 text-slate-700">
        <li>Child progress overview</li>
        <li>Attendance alerts</li>
        <li>Fee status and payment history</li>
      </ul>
    </AppShell>
  );
}
