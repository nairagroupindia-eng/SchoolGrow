import { AppShell } from '@/components/layout/app-shell';

export default function TeacherDashboard() {
  return (
    <AppShell>
      <h2 className="text-2xl font-bold">Teacher Dashboard</h2>
      <ul className="mt-4 list-disc pl-5 text-slate-700">
        <li>Today's classes and lesson planning</li>
        <li>Assignment publishing and grading queue</li>
        <li>Attendance marking quick actions</li>
      </ul>
    </AppShell>
  );
}
