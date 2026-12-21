import Link from 'next/link';
import { LayoutDashboard, Newspaper, CalendarDays, LogOut } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="fixed inset-y-0 left-0 w-64 bg-radio-dark text-white hidden md:block">
        <div className="p-6 border-b border-white/10"><div className="font-display font-bold text-xl">Radio Admin</div></div>
        <nav className="p-4 space-y-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link href="/admin/news" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5"><Newspaper size={20} /> Manage News</Link>
          <Link href="/admin/schedule" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5"><CalendarDays size={20} /> Manage Schedule</Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 w-full text-left mt-8"><LogOut size={20} /> Sign Out</button>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10 md:ml-64">{children}</main>
    </div>
  );
}
