#!/bin/bash
set -e
echo "🚀 Scaffolding Fumbisi Radio Station Next.js Project..."

# 1. Create Directory Structure
mkdir -p ".github/workflows"
mkdir -p "public/icons" "public/images"
mkdir -p "src/app/(public)/news"
mkdir -p "src/app/(public)/news/[slug]"
mkdir -p "src/app/(public)/videos"
mkdir -p "src/app/(public)/audio"
mkdir -p "src/app/(public)/schedule"
mkdir -p "src/app/(public)/presenters"
mkdir -p "src/app/(public)/advertise"
mkdir -p "src/app/(public)/contact"
mkdir -p "src/app/admin/login"
mkdir -p "src/app/admin/dashboard"
mkdir -p "src/app/admin/news"
mkdir -p "src/app/admin/schedule"
mkdir -p "src/app/api/contact"
mkdir -p "src/app/api/advertise"
mkdir -p "src/app/api/heartbeat"
mkdir -p "src/components/layout"
mkdir -p "src/components/ui"
mkdir -p "src/components/home"
mkdir -p "src/components/news"
mkdir -p "src/components/media"
mkdir -p "src/components/admin"
mkdir -p "src/lib/supabase"

echo "📁 Directories created."

# 2. Configuration Files
cat << 'EOF_PKG' > package.json
{
  "name": "fumbisi-radio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.0",
    "@supabase/ssr": "^0.5.1",
    "@supabase/supabase-js": "^2.45.4",
    "axios": "^1.7.7",
    "clsx": "^2.1.1",
    "lucide-react": "^0.453.0",
    "next": "14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.53.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.4.20",
    "eslint": "^8",
    "eslint-config-next": "14.2.15",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.13",
    "typescript": "^5"
  }
}
EOF_PKG

cat << 'EOF_NEXT' > next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.youtube.com' },
      { protocol: 'https', hostname: '**.supabase.co' },
    ],
  },
};
export default nextConfig;
EOF_NEXT

cat << 'EOF_TW' > tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        radio: {
          red: '#DC2626',
          'red-dark': '#991B1B',
          dark: '#0F172A',
          slate: '#1E293B',
          light: '#F8FAFC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
EOF_TW

cat << 'EOF_TS' > tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF_TS

cat << 'EOF_POST' > postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF_POST

cat << 'EOF_ENV' > .env.local.example
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_STATION_FREQUENCY="95.5 FM"
NEXT_PUBLIC_STATION_NAME="Fumbisi Community Radio"
EOF_ENV

cat << 'EOF_GIT' > .gitignore
node_modules/
.next/
out/
.env.local
.env*.local
.DS_Store
*.pem
.vscode/
EOF_GIT

# 3. Global Styles & Root Layout
cat << 'EOF_CSS' > src/app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
  }
  html { scroll-behavior: smooth; }
  body { @apply bg-white text-radio-dark antialiased; }
}

@layer components {
  .container-custom { @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8; }
  .section-padding { @apply py-16 md:py-24; }
  .btn-primary { @apply bg-radio-red hover:bg-radio-red-dark text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg; }
  .btn-outline { @apply border-2 border-radio-red text-radio-red hover:bg-radio-red hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200; }
  .section-title { @apply font-display text-3xl md:text-4xl font-bold text-radio-dark mb-4; }
}
EOF_CSS

cat << 'EOF_ROOT' > src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fumbisi Community Radio - The Voice of Builsa South',
  description: 'News, Culture, and Community Updates from Fumbisi, Upper East Region. Tune in at 95.5 FM.',
  icons: { icon: '/icons/icon-192.png' },
};

export const viewport: Viewport = { themeColor: '#DC2626', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
EOF_ROOT

# 4. UI Components
cat << 'EOF_UTILS' > src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
export function cn(...inputs: ClassValue[]) { return inputs.filter(Boolean).join(' '); }
EOF_UTILS

cat << 'EOF_BTN' > src/components/ui/button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' }>(
  ({ className, variant = 'primary', ...props }, ref) => (
    <button ref={ref} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-outline', className)} {...props} />
  )
);
Button.displayName = 'Button';
export { Button };
EOF_BTN

cat << 'EOF_INPUT' > src/components/ui/input.tsx
import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn('w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-radio-red focus:border-transparent outline-none transition', className)} {...props} />
  )
);
Input.displayName = 'Input';
export { Input };
EOF_INPUT

cat << 'EOF_TEXTAREA' > src/components/ui/textarea.tsx
import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn('w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-radio-red focus:border-transparent outline-none transition resize-none', className)} {...props} />
  )
);
Textarea.displayName = 'Textarea';
export { Textarea };
EOF_TEXTAREA

cat << 'EOF_CARD' > src/components/ui/card.tsx
import { cn } from '@/lib/utils';
export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden', className)} {...props}>{children}</div>;
}
export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>;
}
EOF_CARD

# 5. Layout Components
cat << 'EOF_HEADER' > src/components/layout/Header.tsx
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
EOF_HEADER

cat << 'EOF_MOBILENAV' > src/components/layout/MobileNav.tsx
import Link from 'next/link';
import { cn } from '@/lib/utils';
export function MobileNav({ open, onClose, links }: { open: boolean; onClose: () => void; links: { href: string; label: string }[] }) {
  return (
    <div className={cn('lg:hidden fixed inset-0 top-20 bg-white z-40 transition-transform', open ? 'translate-x-0' : 'translate-x-full')}>
      <nav className="flex flex-col p-6 gap-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className="text-lg font-medium py-3 border-b border-gray-100">{link.label}</Link>
        ))}
        <Link href="/advertise" onClick={onClose} className="btn-primary text-center mt-4">Partner With Us</Link>
      </nav>
    </div>
  );
}
EOF_MOBILENAV

cat << 'EOF_FOOTER' > src/components/layout/Footer.tsx
import Link from 'next/link';
import { Mail, Phone, MapPin, Radio } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-radio-dark text-white">
      <div className="container-custom py-16 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Radio size={24} className="text-radio-red" />
            <div className="font-display font-bold text-xl">Fumbisi Radio</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/news" className="hover:text-white">Latest News</Link></li>
            <li><Link href="/schedule" className="hover:text-white">Program Schedule</Link></li>
            <li><Link href="/videos" className="hover:text-white">Video Gallery</Link></li>
            <li><Link href="/advertise" className="hover:text-white">Advertise With Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> Fumbisi, Builsa South, Upper East, Ghana</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 mt-0.5" /> 020 000 0000</li>
            <li className="flex gap-2"><Mail size={16} className="shrink-0 mt-0.5" /> info@fumbisiradio.com</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Tune In</h4>
          <p className="text-sm text-gray-400 mb-4">Catch us on <span className="text-radio-red font-bold">95.5 FM</span> across the Builsa South District.</p>
          <div className="flex gap-4">
            {/* Social placeholders */}
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">FB</div>
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">X</div>
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">YT</div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Fumbisi Community Radio. All rights reserved.
      </div>
    </footer>
  );
}
EOF_FOOTER

cat << 'EOF_PUB_LAYOUT' > "src/app/(public)/layout.tsx"
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
EOF_PUB_LAYOUT

# 6. Home Page & Components
cat << 'EOF_HOME' > "src/app/(public)/page.tsx"
import { Hero } from '@/components/home/Hero';
import { LatestNews } from '@/components/home/LatestNews';
import { VideoHighlights } from '@/components/home/VideoHighlights';
import { SchedulePreview } from '@/components/home/SchedulePreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestNews />
      <VideoHighlights />
      <SchedulePreview />
    </>
  );
}
EOF_HOME

cat << 'EOF_HERO' > src/components/home/Hero.tsx
import Link from 'next/link';
import { Radio, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-radio-dark via-radio-slate to-radio-dark text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
      <div className="container-custom relative py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 bg-radio-red/20 text-radio-red px-4 py-1 rounded-full text-sm font-semibold border border-radio-red/30">
              <Radio size={16} /> LIVE ON AIR • 95.5 FM
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            The Voice of <span className="text-radio-red">Builsa South</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/schedule" className="btn-primary flex items-center gap-2"><Play size={20} /> View Today's Schedule</Link>
            <Link href="/news" className="bg-white/10 backdrop-blur border-2 border-white/20 text-white hover:bg-white hover:text-radio-dark font-semibold px-6 py-3 rounded-lg transition">
              Read Latest News
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
EOF_HERO

cat << 'EOF_LATEST_NEWS' > src/components/home/LatestNews.tsx
import Link from 'next/link';
import { Calendar } from 'lucide-react';

const mockNews = [
  { title: 'Community Farmers Receive New Drought-Resistant Seeds', category: 'Agriculture', date: 'Dec 18, 2026', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80' },
  { title: 'Fumbisi Market Expansion Project Breaks Ground', category: 'Community', date: 'Dec 15, 2026', image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80' },
  { title: 'Health Outreach Provides Free Screenings in Builsa South', category: 'Health', date: 'Dec 12, 2026', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80' },
];

export function LatestNews() {
  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">Latest News & Updates</h2>
          <Link href="/news" className="text-radio-red font-semibold hover:underline">View All News →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {mockNews.map((news) => (
            <Link href={`/news/${news.title.toLowerCase().replace(/\s+/g, '-')}`} key={news.title} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                    <Calendar size={12} /> {news.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">{news.title}</h3>
                  <p className="text-sm text-gray-500">{news.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF_LATEST_NEWS

cat << 'EOF_VIDEO_HIGHLIGHTS' > src/components/home/VideoHighlights.tsx
import { Play } from 'lucide-react';

const mockVideos = [
  { title: 'Chief of Fumbisi Addresses Youth Employment', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' },
  { title: 'Harvest Festival Highlights 2026', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
];

export function VideoHighlights() {
  return (
    <section className="section-padding bg-radio-dark text-white">
      <div className="container-custom">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Video Highlights</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {mockVideos.map((vid) => (
            <div key={vid.title} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                  <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold">{vid.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF_VIDEO_HIGHLIGHTS

cat << 'EOF_SCHEDULE_PREVIEW' > src/components/home/SchedulePreview.tsx
import Link from 'next/link';
import { Clock } from 'lucide-react';

const todayShows = [
  { time: '06:00 AM', title: 'Morning Drive & News', presenter: 'DJ Kwame' },
  { time: '10:00 AM', title: 'Women in Agriculture', presenter: 'Mama Ama' },
  { time: '02:00 PM', title: 'Youth Connect', presenter: 'DJ Blaze' },
  { time: '06:00 PM', title: 'Evening Gospel', presenter: 'Pastor John' },
];

export function SchedulePreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">Today's Schedule</h2>
          <Link href="/schedule" className="text-radio-red font-semibold hover:underline">View Full Schedule →</Link>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {todayShows.map((show, i) => (
            <div key={show.title} className={`flex items-center justify-between p-6 ${i !== todayShows.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-bold text-radio-dark">{show.title}</div>
                  <div className="text-sm text-gray-500">with {show.presenter}</div>
                </div>
              </div>
              <div className="font-semibold text-radio-red">{show.time}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF_SCHEDULE_PREVIEW

# 7. Public Pages
cat << 'EOF_NEWS' > "src/app/(public)/news/page.tsx"
import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';

const allNews = Array.from({ length: 9 }).map((_, i) => ({
  title: `Community Update Article Number ${i + 1}`,
  category: ['Agriculture', 'Health', 'Community', 'Education'][i % 4],
  date: 'Dec 18, 2026',
  image: `https://images.unsplash.com/photo-${1600000000000 + i * 1000}?w=800&q=80`,
}));

export default function NewsPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Latest News</h1>
          <p className="text-lg text-gray-700">Stay informed with the latest happenings in Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {allNews.map((news, i) => (
            <Link href={`/news/article-${i}`} key={i} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                    <Tag size={12} /> {news.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">{news.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto"><Calendar size={12} /> {news.date}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_NEWS

cat << 'EOF_NEWS_DETAIL' > "src/app/(public)/news/[slug]/page.tsx"
import { Calendar, Tag, User } from 'lucide-react';

export default function NewsDetailPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom max-w-4xl">
          <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-4 uppercase tracking-wide">
            <Tag size={12} /> AGRICULTURE
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-radio-dark mb-6">Community Farmers Receive New Drought-Resistant Seeds</h1>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2"><Calendar size={16} /> December 18, 2026</div>
            <div className="flex items-center gap-2"><User size={16} /> By Admin</div>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="h-96 rounded-2xl overflow-hidden mb-12 bg-gray-200">
            <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80" alt="Cover" className="w-full h-full object-cover" />
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-xl leading-relaxed">This is a mock article body. In the final version, this content will be pulled dynamically from the Supabase database, allowing the station admin to publish rich text news updates.</p>
            <p>The Fumbisi Community Radio station serves as the primary information hub for the Builsa South District. Through this digital portal, we archive our broadcasts, share critical community updates, and provide a platform for local voices.</p>
            <h2 className="font-display text-2xl font-bold text-radio-dark mt-8">Impact on Local Farming</h2>
            <p>The distribution of these seeds is expected to increase yield by 30% in the upcoming harvest season, directly supporting the livelihoods of over 500 smallholder families in the region.</p>
          </div>
        </div>
      </section>
    </>
  );
}
EOF_NEWS_DETAIL

cat << 'EOF_SCHEDULE' > "src/app/(public)/schedule/page.tsx"
import { Clock, Radio } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const mockSchedule: Record<string, { time: string; title: string; presenter: string }[]> = {
  Monday: [
    { time: '06:00 - 10:00', title: 'Morning Drive & News', presenter: 'DJ Kwame' },
    { time: '10:00 - 12:00', title: 'Women in Agriculture', presenter: 'Mama Ama' },
    { time: '14:00 - 16:00', title: 'Youth Connect', presenter: 'DJ Blaze' },
  ],
};

export default function SchedulePage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Program Schedule</h1>
          <p className="text-lg text-gray-700">Tune in at 95.5 FM. Here is what's playing this week.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom space-y-12">
          {days.map((day) => (
            <div key={day}>
              <h2 className="font-display text-2xl font-bold text-radio-dark mb-6 flex items-center gap-2">
                <Radio size={24} className="text-radio-red" /> {day}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {(mockSchedule[day] || [{ time: '06:00 - 22:00', title: 'Music & Community Updates', presenter: 'Auto-DJ' }]).map((show, i, arr) => (
                  <div key={show.title} className={`flex flex-col md:flex-row md:items-center justify-between p-6 ${i !== arr.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <div className="flex items-center gap-4 mb-2 md:mb-0">
                      <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-radio-dark text-lg">{show.title}</div>
                        <div className="text-sm text-gray-500">with {show.presenter}</div>
                      </div>
                    </div>
                    <div className="font-semibold text-radio-red bg-radio-red/10 px-4 py-2 rounded-lg">{show.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_SCHEDULE

cat << 'EOF_VIDEOS' > "src/app/(public)/videos/page.tsx"
import { Play } from 'lucide-react';

const mockVideos = Array.from({ length: 6 }).map((_, i) => ({
  title: `News Segment Video Highlight ${i + 1}`,
  thumb: i % 2 === 0 ? 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' : 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
}));

export default function VideosPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Video Gallery</h1>
          <p className="text-lg text-gray-700">Watch news-worthy segments, community events, and interviews.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockVideos.map((vid, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-gray-200">
                <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                  <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold text-radio-dark group-hover:text-radio-red transition">{vid.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_VIDEOS

cat << 'EOF_AUDIO' > "src/app/(public)/audio/page.tsx"
import { Play, Pause, Clock } from 'lucide-react';

const mockAudio = Array.from({ length: 5 }).map((_, i) => ({
  title: `Morning Show Highlight - Episode ${i + 1}`,
  duration: `${Math.floor(Math.random() * 10) + 2}:${Math.floor(Math.random() * 50) + 10}`,
}));

export default function AudioPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Audio Snippets & Podcasts</h1>
          <p className="text-lg text-gray-700">Listen to highlights from our best shows and community interviews.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl space-y-4">
          {mockAudio.map((clip, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-6">
              <button className="w-14 h-14 bg-radio-red rounded-full flex items-center justify-center text-white shrink-0 hover:bg-radio-red-dark transition">
                <Play size={24} className="ml-1" />
              </button>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-radio-dark mb-1">{clip.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={14} /> {clip.duration} mins
                </div>
              </div>
              <div className="hidden md:block w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-radio-red"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_AUDIO

cat << 'EOF_PRESENTERS' > "src/app/(public)/presenters/page.tsx"
import { Mic } from 'lucide-react';

const mockPresenters = Array.from({ length: 6 }).map((_, i) => ({
  name: ['DJ Kwame', 'Mama Ama', 'DJ Blaze', 'Pastor John', 'Auntie Sarah', 'Brother Mike'][i],
  show: ['Morning Drive', 'Women in Ag', 'Youth Connect', 'Evening Gospel', 'Market News', 'Sports Wrap'][i],
  image: `https://i.pravatar.cc/400?img=${i + 10}`,
}));

export default function PresentersPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Meet Our Presenters</h1>
          <p className="text-lg text-gray-700">The voices that bring Fumbisi Community Radio to life every day.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockPresenters.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-center group">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-radio-red/10 rounded-full flex items-center justify-center mx-auto mb-4 text-radio-red">
                  <Mic size={24} />
                </div>
                <h3 className="font-display text-xl font-bold text-radio-dark mb-1">{p.name}</h3>
                <p className="text-radio-red font-semibold text-sm">{p.show}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_PRESENTERS

cat << 'EOF_ADVERTISE' > "src/app/(public)/advertise/page.tsx"
import { Check, Megaphone } from 'lucide-react';
import Link from 'next/link';

const packages = [
  { name: 'Standard Jingle', price: 'GHS 150', features: ['30-second audio spot', 'Aired 3x daily for 1 week', 'Professional voiceover included'] },
  { name: 'Live Read', price: 'GHS 250', features: ['60-second presenter mention', 'Aired during peak hours', 'Includes social media shoutout'] },
  { name: 'Show Sponsorship', price: 'GHS 1,500', features: ['Exclusive branding for 1 month', 'Presenter mentions every episode', 'Logo on website & socials'] },
];

export default function AdvertisePage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom text-center max-w-3xl">
          <div className="w-16 h-16 bg-radio-red rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
            <Megaphone size={32} />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Advertise With Us</h1>
          <p className="text-lg text-gray-700">Reach thousands of listeners across the Builsa South District and beyond.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg) => (
            <div key={pkg.name} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col">
              <h3 className="font-display text-2xl font-bold text-radio-dark mb-2">{pkg.name}</h3>
              <div className="text-3xl font-bold text-radio-red mb-6">{pkg.price}<span className="text-sm text-gray-500 font-normal">/week</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-600">
                    <Check size={20} className="text-radio-red shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-outline text-center w-full">Inquire Now</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
EOF_ADVERTISE

cat << 'EOF_CONTACT' > "src/app/(public)/contact/page.tsx"
import { MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700">We'd love to hear from our listeners and partners.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-radio-dark mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><MapPin size={24} /></div>
                <div><div className="font-semibold">Address</div><div className="text-gray-600">Fumbisi, Builsa South, Upper East Region, Ghana</div></div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><Phone size={24} /></div>
                <div><div className="font-semibold">Phone</div><div className="text-gray-600">020 000 0000</div></div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><Mail size={24} /></div>
                <div><div className="font-semibold">Email</div><div className="text-gray-600">info@fumbisiradio.com</div></div>
              </div>
            </div>
          </div>
          <form className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <Input placeholder="Your Name" />
            <Input type="email" placeholder="Email Address" />
            <Input placeholder="Subject" />
            <Textarea placeholder="Your message..." rows={5} />
            <Button type="button" className="w-full">Send Message</Button>
          </form>
        </div>
      </section>
    </>
  );
}
EOF_CONTACT

# 8. Admin Panel & Supabase Libs
cat << 'EOF_MID' > src/middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() { return cookies().getAll(); },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
      },
    },
  });
  if (request.nextUrl.pathname.startsWith('/admin') && !request.nextUrl.pathname.includes('/admin/login')) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      const url = request.nextUrl.clone(); url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }
  return supabaseResponse;
}
export const config = { matcher: ['/admin/:path*'] };
EOF_MID

cat << 'EOF_SUPA_CLIENT' > src/lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';
export function createClient() { return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!); }
EOF_SUPA_CLIENT

cat << 'EOF_SUPA_SERVER' > src/lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
export function createClient() {
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll() { return cookies().getAll(); }, setAll(c) { try { c.forEach(({ name, value, options }) => cookies().set(name, value, options)); } catch {} } },
  });
}
EOF_SUPA_SERVER

cat << 'EOF_ADMIN_LOGIN' > src/app/admin/login/page.tsx
'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message); else router.push('/admin/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-radio-light p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4">
        <h1 className="font-display text-2xl font-bold text-radio-dark text-center">Radio Admin</h1>
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? 'Signing in...' : 'Sign In'}</Button>
      </form>
    </div>
  );
}
EOF_ADMIN_LOGIN

cat << 'EOF_ADMIN_LAYOUT' > src/app/admin/layout.tsx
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
EOF_ADMIN_LAYOUT

cat << 'EOF_ADMIN_DASH' > src/app/admin/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-radio-dark mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {['Total News', 'Scheduled Shows', 'Ad Inquiries'].map((label, i) => (
          <div key={label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-radio-red">{[12, 24, 5][i]}</div>
            <div className="text-sm text-gray-600">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
EOF_ADMIN_DASH

cat << 'EOF_ADMIN_NEWS' > src/app/admin/news/page.tsx
export default function AdminNewsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-radio-dark mb-8">Manage News</h1>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600">News management interface will be wired to Supabase in the next phase.</p>
      </div>
    </div>
  );
}
EOF_ADMIN_NEWS

cat << 'EOF_ADMIN_SCHEDULE' > src/app/admin/schedule/page.tsx
export default function AdminSchedulePage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-radio-dark mb-8">Manage Schedule</h1>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600">Schedule management interface will be wired to Supabase in the next phase.</p>
      </div>
    </div>
  );
}
EOF_ADMIN_SCHEDULE

# 9. API Routes
cat << 'EOF_API_CONTACT' > src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
export async function POST(req: Request) {
  try { await req.json(); return NextResponse.json({ success: true }); }
  catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
}
EOF_API_CONTACT

cat << 'EOF_API_ADV' > src/app/api/advertise/route.ts
import { NextResponse } from 'next/server';
export async function POST(req: Request) {
  try { await req.json(); return NextResponse.json({ success: true }); }
  catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
}
EOF_API_ADV

cat << 'EOF_API_HEARTBEAT' > src/app/api/heartbeat/route.ts
import { NextResponse } from 'next/server';
export async function GET() { return NextResponse.json({ status: 'alive', timestamp: new Date().toISOString() }); }
EOF_API_HEARTBEAT

# 10. GitHub Actions
cat << 'EOF_GHA' > .github/workflows/keep-supabase-alive.yml
name: Keep Supabase Awake
on:
  schedule:
    - cron: '0 */12 * * *'
  workflow_dispatch:
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping Heartbeat
        run: |
          curl -s -o /dev/null -w "HTTP %{http_code}\n" ${{ secrets.SITE_URL }}/api/heartbeat
EOF_GHA

# 11. Placeholder Icons
echo '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192"><rect width="192" height="192" fill="#DC2626"/><text x="96" y="110" font-family="Arial" font-size="80" font-weight="bold" fill="white" text-anchor="middle">R</text></svg>' > public/icons/icon-192.svg
touch public/icons/icon-192.png public/icons/icon-512.png

echo "✅ Scaffolding complete! Run 'npm install' and then 'npm run dev' to start."