import Link from 'next/link';
import { ReactNode } from 'react';

const links = [
  { href: '/dashboard/admin', label: 'Admin' },
  { href: '/dashboard/teacher', label: 'Teacher' },
  { href: '/dashboard/student', label: 'Student' },
  { href: '/dashboard/parent', label: 'Parent' }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-slate-900 text-white p-4 space-y-4">
        <h1 className="text-xl font-semibold">SchoolGrow</h1>
        <nav className="space-y-2">
          {links.map((link) => (
            <Link className="block rounded px-2 py-1 hover:bg-slate-800" key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main>
        <header className="border-b bg-white px-6 py-4 font-medium">Notification Center | Global Search</header>
        <section className="p-6">{children}</section>
      </main>
    </div>
  );
}
