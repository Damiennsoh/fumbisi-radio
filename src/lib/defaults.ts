import type { SiteSettings } from '@/types/database';

export const NEWS_CATEGORIES = [
  'Local News',
  'Business',
  'Entertainment',
  'Sports',
] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  station_name: 'Fumbisi Community Radio',
  station_frequency: '99.7 FM',
  tagline: 'The Voice of Builsa South',
  hero_badge: 'LIVE ON AIR • 99.7 FM',
  hero_title: 'The Voice of Builsa South',
  hero_subtitle: 'Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.',
  hero_image_url: '/images/hero-fumbisi.jpg',
  footer_description: 'The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.',
  contact_email: 'radiofumbisinews@gmail.com',
  contact_phone: '+233 50 097 3366',
  address: 'Fumbisi, Same Building Naa Gamni Oil.Co. Ltd.',
  facebook_url: '',
  twitter_url: '',
  youtube_url: '',
  live_stream_url: '',
};

export function extractYouTubeId(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    /^([A-Za-z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return '';
}
