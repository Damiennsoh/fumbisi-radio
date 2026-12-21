import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fumbisi Community Radio - The Voice of Builsa South',
  description: 'News, Culture, and Community Updates from Fumbisi, Upper East Region. Tune in at 99.7 FM.',
  icons: { icon: '/images/logo.jpg' },
};

export const viewport: Viewport = { themeColor: '#DC2626', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
