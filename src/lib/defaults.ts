import type { ProgramItem, SiteSettings } from '@/types/database';

export const NEWS_CATEGORIES = [
  'Local News',
  'Business',
  'Entertainment',
  'Sports',
] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  station_name: 'Radio Fumbisi',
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

const DAY_ORDER: Record<string, number> = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
  Saturday: 5,
  Sunday: 6,
};

function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function sortProgramsChronologically(programs: ProgramItem[]): ProgramItem[] {
  return [...programs].sort((a, b) => {
    const dayDiff = (DAY_ORDER[a.day_of_week] ?? 99) - (DAY_ORDER[b.day_of_week] ?? 99);
    if (dayDiff !== 0) return dayDiff;
    const timeDiff = parseTimeToMinutes(a.start_time) - parseTimeToMinutes(b.start_time);
    if (timeDiff !== 0) return timeDiff;
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
}
