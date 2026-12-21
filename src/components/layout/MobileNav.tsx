import Link from 'next/link';
import { LogIn, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MobileNav({
  open,
  onClose,
  links,
  isAdmin,
}: {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  isAdmin: boolean;
}) {
  return (
    <div
      className={cn(
        'lg:hidden fixed inset-0 top-24 bg-white z-40 transition-transform overflow-y-auto',
        open ? 'translate-x-0' : 'translate-x-full'
      )}
    >
      <nav className="flex flex-col p-6 gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="text-lg font-medium py-3 border-b border-gray-100"
          >
            {link.label}
          </Link>
        ))}
        <Link href="/advertise" onClick={onClose} className="btn-primary text-center mt-4">
          Partner With Us
        </Link>
        {isAdmin ? (
          <Link
            href="/admin/dashboard"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 bg-radio-dark text-white font-semibold px-6 py-3 rounded-lg mt-2"
          >
            <ShieldCheck size={18} /> Admin Dashboard
          </Link>
        ) : (
          <Link
            href="/admin/login"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 border border-gray-300 text-radio-dark font-semibold px-6 py-3 rounded-lg mt-2"
          >
            <LogIn size={18} /> Login
          </Link>
        )}
      </nav>
    </div>
  );
}
