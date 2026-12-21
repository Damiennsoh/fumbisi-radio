'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, LogIn, ShieldCheck } from 'lucide-react';
import { MobileNav } from './MobileNav';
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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="container-custom flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt={`${settings.station_name} Logo`}
            className="w-12 h-12 rounded-full object-cover bg-white border border-gray-200 shrink-0"
          />
          <div>
            <div className="font-display font-bold text-radio-dark text-lg leading-tight">
              {settings.station_name}
            </div>
            <div className="text-xs text-gray-500 leading-tight">
              {settings.station_frequency} • {settings.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-radio-red font-medium transition text-sm"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/advertise" className="btn-primary text-sm px-4 py-2">
            Partner With Us
          </Link>
          {isAdmin ? (
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 bg-radio-dark text-white hover:bg-radio-slate text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
              <ShieldCheck size={16} /> Admin
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 border border-gray-300 text-radio-dark hover:border-radio-red hover:text-radio-red text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
              <LogIn size={16} /> Login
            </Link>
          )}
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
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
