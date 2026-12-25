'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Mail,
  MessageSquare,
  Newspaper,
  CalendarDays,
  Video,
  Headphones,
  Mic,
  Star,
  Settings,
  Home,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useToast } from '@/components/ui/toast';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/audience', label: 'Audience', icon: BarChart3 },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/comments', label: 'Comments', icon: MessageSquare },
  { href: '/admin/news', label: 'News & Featured', icon: Newspaper },
  { href: '/admin/schedule', label: 'Program Schedule', icon: CalendarDays },
  { href: '/admin/videos', label: 'Videos (YouTube)', icon: Video },
  { href: '/admin/audio', label: 'Audio & Podcasts', icon: Headphones },
  { href: '/admin/presenters', label: 'Presenters', icon: Mic },
  { href: '/admin/homepage', label: 'Homepage & Hero', icon: Star },
  { href: '/admin/settings', label: 'Site & Footer Settings', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { success } = useToast();

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    success('Signed out successfully.');
    router.push('/');
    router.refresh();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div className="font-display font-bold text-lg text-white">Fumbisi Radio Admin</div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="md:hidden text-gray-300 hover:text-white"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                active
                  ? 'bg-white/15 text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full bg-amber-500 hover:bg-amber-400 text-radio-dark font-semibold px-4 py-2.5 rounded-lg text-sm transition"
        >
          <Home size={18} /> View Website
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white w-full text-left transition"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-radio-dark text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="font-display font-bold text-lg">Fumbisi Radio Admin</div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg hover:bg-white/10"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-radio-dark text-white hidden md:block z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-radio-dark text-white h-full shadow-xl">{sidebarContent}</div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      <main className="flex-1 p-6 md:p-10 md:ml-64 max-w-6xl">{children}</main>
    </div>
  );
}
