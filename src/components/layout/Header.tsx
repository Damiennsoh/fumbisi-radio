'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, LogIn, ShieldCheck, Radio } from 'lucide-react';
import { MobileNav } from './MobileNav';
import { useListenLive } from './ListenLiveBar';
import { createClient } from '@/lib/supabase/client';
import type { SiteSettings } from '@/types/database';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/news', label: 'News' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/videos', label: 'Videos' },
  { href: '/audio', label: 'Audio' },
  { href: '/presenters', label: 'Presenters' },
  { href: '/advertise', label: 'Advertise' },
  { href: '/contact', label: 'Contact' },
];

export function Header({ settings }: { settings: SiteSettings }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();
  const { isPlaying, openAndToggle } = useListenLive();

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setIsAdmin(Boolean(data.user));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(Boolean(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-gray-100 bg-white">
        <div className="container-custom flex h-24 items-center justify-between md:h-28">
          <Link href="/" className="flex min-w-0 items-center gap-3 md:gap-4">
            <img
              src="/images/logo.jpg"
              alt={`${settings.station_name} Logo`}
              className="h-20 w-20 shrink-0 object-contain md:h-24 md:w-24"
            />
            <div className="min-w-0">
              <div className="font-display text-lg font-bold leading-tight tracking-tight text-radio-dark md:text-2xl">
                {settings.station_name}
              </div>
              <div className="mt-1 text-sm leading-tight text-gray-500">
                {settings.tagline}
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-4 border-l border-gray-200 pl-6 md:flex">
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-500">Tune in on</div>
              <div className="font-display text-xl font-bold text-radio-red">
                {settings.station_frequency}
              </div>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-radio-dark transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radio-red lg:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className="hidden bg-radio-dark text-white shadow-sm lg:block">
        <div className="container-custom flex h-14 items-center justify-between gap-4">
          <nav className="flex h-full items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex h-full items-center px-3 text-sm font-semibold transition-colors hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-radio-red text-white' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={openAndToggle}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition"
            >
              <Radio size={16} /> {isPlaying ? 'Playing Live' : 'Listen Live'}
            </button>
            <Link
              href="/advertise"
              className="rounded-md bg-radio-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-radio-red-dark"
            >
              Partner With Us
            </Link>
            {isAdmin ? (
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <ShieldCheck size={16} /> Admin
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <LogIn size={16} /> Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        isAdmin={isAdmin}
      />
    </header>
  );
}
