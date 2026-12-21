'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Radio } from 'lucide-react';
import { MobileNav } from './MobileNav';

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

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="container-custom flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-radio-red rounded-lg flex items-center justify-center text-white">
            <Radio size={24} />
          </div>
          <div>
            <div className="font-display font-bold text-radio-dark text-lg leading-tight">Fumbisi Radio</div>
            <div className="text-xs text-gray-500 leading-tight">95.5 FM • The Voice of Builsa South</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-700 hover:text-radio-red font-medium transition text-sm">
              {link.label}
            </Link>
          ))}
          <Link href="/advertise" className="btn-primary text-sm px-4 py-2">Partner With Us</Link>
        </nav>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} links={navLinks} />
    </header>
  );
}
