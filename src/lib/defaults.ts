import type {
  AudioItem,
  NewsArticle,
  PresenterItem,
  ProgramItem,
  SiteSettings,
  VideoItem,
} from '@/types/database';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  station_name: 'Fumbisi Community Radio',
  station_frequency: '95.5 FM',
  tagline: 'The Voice of Builsa South',
  hero_badge: 'LIVE ON AIR • 95.5 FM',
  hero_title: 'The Voice of Builsa South',
  hero_subtitle:
    'Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.',
  hero_image_url: '',
  footer_description:
    'The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.',
  contact_email: 'radiofumbisinews@gmail.com',
  contact_phone: '+233 50 097 3366',
  address: 'Fumbisi, Same Building Naa Gamni Oil.Co. Ltd.',
  facebook_url: '',
  twitter_url: '',
  youtube_url: '',
};

export const DEFAULT_NEWS: NewsArticle[] = [
  {
    id: 'default-1',
    title: 'Community Farmers Receive New Drought-Resistant Seeds',
    slug: 'community-farmers-receive-new-drought-resistant-seeds',
    category: 'Agriculture',
    excerpt:
      'Over 500 smallholder families in Builsa South benefit from new drought-resistant seed distribution ahead of the planting season.',
    content:
      'Fumbisi Community Radio serves as the primary information hub for the Builsa South District. Over 500 smallholder families in the region have received drought-resistant seeds to boost harvest resilience and food security.',
    image_url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    author: 'Station Admin',
    featured_on_home: true,
    published: true,
    published_at: '2026-12-18T08:00:00Z',
  },
  {
    id: 'default-2',
    title: 'Fumbisi Market Expansion Project Breaks Ground',
    slug: 'fumbisi-market-expansion-project-breaks-ground',
    category: 'Community',
    excerpt:
      'Local traders and district leaders celebrate the start of the Fumbisi central market expansion.',
    content:
      'District officials, traditional leaders, and market women gathered in Fumbisi to break ground on new market stalls and storage facilities designed to support regional trade.',
    image_url: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80',
    author: 'Station Admin',
    featured_on_home: true,
    published: true,
    published_at: '2026-12-15T08:00:00Z',
  },
  {
    id: 'default-3',
    title: 'Health Outreach Provides Free Screenings in Builsa South',
    slug: 'health-outreach-provides-free-screenings-in-builsa-south',
    category: 'Health',
    excerpt:
      'Community health workers partnered with local clinics to offer free checkups and health education.',
    content:
      'Residents across Fumbisi and neighboring communities received free blood pressure, malaria, and maternal health screenings during the weekend outreach.',
    image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    author: 'Station Admin',
    featured_on_home: true,
    published: true,
    published_at: '2026-12-12T08:00:00Z',
  },
];

export const DEFAULT_PROGRAMS: ProgramItem[] = [
  {
    id: 'prog-1',
    day_of_week: 'Monday',
    start_time: '06:00 AM',
    end_time: '10:00 AM',
    title: 'Morning Drive & News',
    presenter: 'DJ Kwame',
    description: 'Local headlines, weather, and community announcements.',
    sort_order: 1,
  },
  {
    id: 'prog-2',
    day_of_week: 'Monday',
    start_time: '10:00 AM',
    end_time: '12:00 PM',
    title: 'Women in Agriculture',
    presenter: 'Mama Ama',
    description: 'Farming tips, market prices, and women-led cooperatives.',
    sort_order: 2,
  },
  {
    id: 'prog-3',
    day_of_week: 'Monday',
    start_time: '02:00 PM',
    end_time: '04:00 PM',
    title: 'Youth Connect',
    presenter: 'DJ Blaze',
    description: 'Skills, education, entrepreneurship, and music.',
    sort_order: 3,
  },
  {
    id: 'prog-4',
    day_of_week: 'Monday',
    start_time: '06:00 PM',
    end_time: '08:00 PM',
    title: 'Evening Gospel',
    presenter: 'Pastor John',
    description: 'Inspirational music and community reflections.',
    sort_order: 4,
  },
];

export const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Chief of Fumbisi Addresses Youth Employment',
    youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    youtube_id: 'dQw4w9WgXcQ',
    description: 'Community address on youth skills and local enterprise.',
    featured_on_home: true,
  },
  {
    id: 'vid-2',
    title: 'Harvest Festival Highlights 2026',
    youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    youtube_id: 'dQw4w9WgXcQ',
    description: 'Cultural performances and community celebrations from Builsa South.',
    featured_on_home: true,
  },
];

export const DEFAULT_AUDIOS: AudioItem[] = [
  {
    id: 'aud-1',
    title: 'Morning Show Highlight - Community Agriculture Update',
    category: 'Show Highlight',
    audio_url: '',
    duration: '05:40',
    description: 'Highlights from our weekly agricultural extension discussion.',
  },
  {
    id: 'aud-2',
    title: 'Builsa South District Health Briefing',
    category: 'News',
    audio_url: '',
    duration: '04:15',
    description: 'Key takeaways from the district health directorate.',
  },
];

export const DEFAULT_PRESENTERS: PresenterItem[] = [
  {
    id: 'pres-1',
    name: 'DJ Kwame',
    show_name: 'Morning Drive & News',
    bio: 'Bringing you the latest morning news and community updates.',
    image_url: 'https://i.pravatar.cc/400?img=11',
    sort_order: 1,
  },
  {
    id: 'pres-2',
    name: 'Mama Ama',
    show_name: 'Women in Agriculture',
    bio: 'Championing local farmers and women-led agribusinesses.',
    image_url: 'https://i.pravatar.cc/400?img=12',
    sort_order: 2,
  },
  {
    id: 'pres-3',
    name: 'DJ Blaze',
    show_name: 'Youth Connect',
    bio: 'Connecting Builsa South youth with opportunities and music.',
    image_url: 'https://i.pravatar.cc/400?img=13',
    sort_order: 3,
  },
];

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
