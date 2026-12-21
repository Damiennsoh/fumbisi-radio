import { createClient } from '@/lib/supabase/server';
import {
  DEFAULT_AUDIOS,
  DEFAULT_NEWS,
  DEFAULT_PRESENTERS,
  DEFAULT_PROGRAMS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_VIDEOS,
} from '@/lib/defaults';
import type {
  AudioItem,
  NewsArticle,
  PresenterItem,
  ProgramItem,
  SiteSettings,
  VideoItem,
} from '@/types/database';

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = createClient();
    if (!supabase) return DEFAULT_SITE_SETTINGS;
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();
    if (error || !data) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...data };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getNews(onlyFeatured = false): Promise<NewsArticle[]> {
  try {
    const supabase = createClient();
    if (!supabase) {
      return onlyFeatured ? DEFAULT_NEWS.filter((n) => n.featured_on_home) : DEFAULT_NEWS;
    }
    let query = supabase
      .from('news')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false });
    if (onlyFeatured) {
      query = query.eq('featured_on_home', true).limit(6);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return onlyFeatured ? DEFAULT_NEWS.filter((n) => n.featured_on_home) : DEFAULT_NEWS;
    }
    return data as NewsArticle[];
  } catch {
    return onlyFeatured ? DEFAULT_NEWS.filter((n) => n.featured_on_home) : DEFAULT_NEWS;
  }
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  try {
    const supabase = createClient();
    if (!supabase) {
      return DEFAULT_NEWS.find((n) => n.slug === slug) ?? DEFAULT_NEWS[0];
    }
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error || !data) {
      return DEFAULT_NEWS.find((n) => n.slug === slug) ?? null;
    }
    return data as NewsArticle;
  } catch {
    return DEFAULT_NEWS.find((n) => n.slug === slug) ?? null;
  }
}

export async function getPrograms(): Promise<ProgramItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return DEFAULT_PROGRAMS;
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_PROGRAMS;
    return data as ProgramItem[];
  } catch {
    return DEFAULT_PROGRAMS;
  }
}

export async function getVideos(onlyFeatured = false): Promise<VideoItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) {
      return onlyFeatured ? DEFAULT_VIDEOS.filter((v) => v.featured_on_home) : DEFAULT_VIDEOS;
    }
    let query = supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });
    if (onlyFeatured) {
      query = query.eq('featured_on_home', true).limit(4);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return onlyFeatured ? DEFAULT_VIDEOS.filter((v) => v.featured_on_home) : DEFAULT_VIDEOS;
    }
    return data as VideoItem[];
  } catch {
    return onlyFeatured ? DEFAULT_VIDEOS.filter((v) => v.featured_on_home) : DEFAULT_VIDEOS;
  }
}

export async function getAudios(): Promise<AudioItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return DEFAULT_AUDIOS;
    const { data, error } = await supabase
      .from('audios')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return DEFAULT_AUDIOS;
    return data as AudioItem[];
  } catch {
    return DEFAULT_AUDIOS;
  }
}

export async function getPresenters(): Promise<PresenterItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return DEFAULT_PRESENTERS;
    const { data, error } = await supabase
      .from('presenters')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_PRESENTERS;
    return data as PresenterItem[];
  } catch {
    return DEFAULT_PRESENTERS;
  }
}
