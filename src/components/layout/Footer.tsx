import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import type { SiteSettings } from '@/types/database';
import { BackToTopButton } from './BackToTopButton';

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: 'FB', href: settings.facebook_url, title: 'Facebook' },
    { label: 'X', href: settings.twitter_url, title: 'X / Twitter' },
    { label: 'YT', href: settings.youtube_url, title: 'YouTube' },
  ];

  return (
    <footer className="bg-radio-dark text-white">
      <div className="container-custom py-16 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/images/logo.jpg"
              alt={`${settings.station_name} Logo`}
              className="h-16 w-16 shrink-0 rounded-xl bg-white p-1 object-contain"
            />
            <div className="font-display font-bold text-xl">{settings.station_name}</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">{settings.footer_description}</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link href="/news" className="hover:text-white transition">
                Latest News
              </Link>
            </li>
            <li>
              <Link href="/schedule" className="hover:text-white transition">
                Program Schedule
              </Link>
            </li>
            <li>
              <Link href="/videos" className="hover:text-white transition">
                Video Gallery
              </Link>
            </li>
            <li>
              <Link href="/audio" className="hover:text-white transition">
                Audio &amp; Podcasts
              </Link>
            </li>
            <li>
              <Link href="/advertise" className="hover:text-white transition">
                Advertise With Us
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-white transition text-gray-500">
                Staff Portal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-2">
              <MapPin size={16} className="shrink-0 mt-0.5 text-radio-red" />
              <span>{settings.address}</span>
            </li>
            <li className="flex gap-2">
              <Phone size={16} className="shrink-0 mt-0.5 text-radio-red" />
              <a href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`} className="hover:text-white transition">
                {settings.contact_phone}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="shrink-0 mt-0.5 text-radio-red" />
              <a href={`mailto:${settings.contact_email}`} className="hover:text-white transition">
                {settings.contact_email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Tune In</h4>
          <p className="text-sm text-gray-400 mb-4">
            Catch us on <span className="text-radio-red font-bold">{settings.station_frequency}</span> across the Builsa South District.
          </p>
          <div className="flex gap-3">
            {socials.map((s) =>
              s.href ? (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.title}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition text-xs font-semibold"
                >
                  {s.label}
                </a>
              ) : (
                <span
                  key={s.label}
                  title={s.title}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-xs font-semibold text-gray-400"
                >
                  {s.label}
                </span>
              )
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>
            © {new Date().getFullYear()} {settings.station_name}. All rights reserved.
          </span>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
