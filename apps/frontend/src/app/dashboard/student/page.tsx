import { AppShell } from '@/components/layout/app-shell';

export default function StudentDashboard() {
  return (
    <AppShell>
      <h2 className="text-2xl font-bold">Student Dashboard</h2>
      <ul className="mt-4 list-disc pl-5 text-slate-700">
        <li>Homework and LMS submissions</li>
        <li>Grades and exam transcripts</li>
        <li>Timetable and academic calendar</li>
      </ul>
    </AppShell>
  );
}
