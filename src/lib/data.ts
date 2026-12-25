import { createClient } from '@/lib/supabase/server';
import { DEFAULT_SITE_SETTINGS, NEWS_CATEGORIES, sortProgramsChronologically } from '@/lib/defaults';
import { normalizeGalleryImages } from '@/lib/news';
import type {
  AudioItem,
  Comment,
  NewsArticle,
  NewsCategory,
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

export async function getNewsCategories(): Promise<string[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [...NEWS_CATEGORIES];

    const { data, error } = await supabase
      .from('news_categories')
      .select('name')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });

    if (!error && data && data.length > 0) {
      return (data as Pick<NewsCategory, 'name'>[]).map((c) => c.name);
    }

    // Fallback: merge default categories with any distinct categories used in news articles
    const { data: newsRows } = await supabase.from('news').select('category').eq('published', true);
    const merged = new Set<string>([...NEWS_CATEGORIES]);
    if (newsRows) {
      for (const row of newsRows as { category: string }[]) {
        if (row.category) merged.add(row.category);
      }
    }
    return Array.from(merged);
  } catch {
    return [...NEWS_CATEGORIES];
  }
}

export async function getNews(onlyFeatured = false, category?: string): Promise<NewsArticle[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    let query = supabase
      .from('news')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false });
    if (onlyFeatured) query = query.eq('featured_on_home', true).limit(7);
    if (category && category !== 'All') query = query.eq('category', category);
    const { data, error } = await query;
    if (error || !data) return [];
    return (data as NewsArticle[]).map((a) => ({
      ...a,
      gallery_images: normalizeGalleryImages(a.gallery_images),
    }));
  } catch {
    return [];
  }
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  try {
    const supabase = createClient();
    if (!supabase) return null;
    const { data, error } = await supabase.from('news').select('*').eq('slug', slug).eq('published', true).maybeSingle();
    if (error || !data) return null;
    const article = data as NewsArticle;
    return { ...article, gallery_images: normalizeGalleryImages(article.gallery_images) };
  } catch {
    return null;
  }
}

export async function getCommentsForArticle(newsId: string): Promise<Comment[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('news_id', newsId)
      .order('created_at', { ascending: true });
    if (error || !data) return [];
    return data as Comment[];
  } catch {
    return [];
  }
}

export async function getPrograms(): Promise<ProgramItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    const { data, error } = await supabase.from('programs').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    return error || !data ? [] : sortProgramsChronologically(data as ProgramItem[]);
  } catch {
    return [];
  }
}

export async function getVideos(onlyFeatured = false): Promise<VideoItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    let query = supabase.from('videos').select('*').order('created_at', { ascending: false });
    if (onlyFeatured) query = query.eq('featured_on_home', true).limit(4);
    const { data, error } = await query;
    if (error || !data) return [];
    return (data as VideoItem[]).filter((v) => !v.is_archived);
  } catch {
    return [];
  }
}

export async function getAudios(): Promise<AudioItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    const { data, error } = await supabase.from('audios').select('*').order('created_at', { ascending: false });
    if (error || !data) return [];
    return (data as AudioItem[]).filter((a) => !a.is_archived);
  } catch {
    return [];
  }
}

export async function getPresenters(): Promise<PresenterItem[]> {
  try {
    const supabase = createClient();
    if (!supabase) return [];
    const { data, error } = await supabase.from('presenters').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    return error || !data ? [] : (data as PresenterItem[]);
  } catch {
    return [];
  }
}
