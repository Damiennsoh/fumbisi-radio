export interface SiteSettings {
  id: number;
  station_name: string;
  station_frequency: string;
  tagline: string;
  hero_badge: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  footer_description: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  facebook_url: string;
  twitter_url: string;
  youtube_url: string;
  live_stream_url?: string;
  updated_at?: string;
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  created_at?: string;
}

export interface NewsGalleryImage {
  url: string;
  caption?: string;
  /** Insert after this 1-based paragraph. 0 = right under the headline image; null/undefined = end gallery. */
  position?: number | null;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  image_url: string;
  gallery_images?: NewsGalleryImage[];
  author: string;
  featured_on_home: boolean;
  published: boolean;
  published_at: string;
  created_at?: string;
}

export interface ProgramItem {
  id: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  title: string;
  presenter: string;
  description: string;
  sort_order: number;
  is_placeholder?: boolean;
  created_at?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtube_url: string;
  youtube_id: string;
  video_url?: string;
  thumbnail_url?: string;
  is_placeholder?: boolean;
  is_archived?: boolean;
  description: string;
  featured_on_home: boolean;
  created_at?: string;
}

export interface AudioItem {
  id: string;
  title: string;
  category: string;
  audio_url: string;
  duration: string;
  description: string;
  is_placeholder?: boolean;
  is_archived?: boolean;
  created_at?: string;
}

export interface PresenterItem {
  id: string;
  name: string;
  show_name: string;
  bio: string;
  image_url: string;
  sort_order: number;
  is_placeholder?: boolean;
  created_at?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export interface Comment {
  id: string;
  news_id: string;
  name: string;
  body: string;
  created_at: string;
}
