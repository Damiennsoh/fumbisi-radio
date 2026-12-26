'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import { DEFAULT_SITE_SETTINGS } from '@/lib/defaults';
import type { NewsArticle, SiteSettings, VideoItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

export default function AdminHomepagePage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const { success, error: toastError } = useToast();

  const loadData = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const [settingsRes, newsRes, videosRes] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('news').select('*').order('published_at', { ascending: false }),
      supabase.from('videos').select('*').order('created_at', { ascending: false }),
    ]);
    if (settingsRes.data) setSettings({ ...DEFAULT_SITE_SETTINGS, ...settingsRes.data });
    if (newsRes.data) setNews(newsRes.data as NewsArticle[]);
    if (videosRes.data) setVideos(videosRes.data as VideoItem[]);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'hero');
      const supabase = createClient();
      if (supabase) {
        const { error } = await supabase.from('site_settings').upsert({ ...settings, id: 1, hero_image_url: url });
        if (error) {
          toastError(error.message);
          return;
        }
      }
      setSettings((prev) => ({ ...prev, hero_image_url: url }));
      success('Hero image updated!');
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from('site_settings')
      .upsert({ ...settings, id: 1, updated_at: new Date().toISOString() });
    if (error) toastError(error.message);
    else success('Hero settings saved!');
  };

  const toggleFeaturedNews = async (item: NewsArticle) => {
    const supabase = createClient();
    if (!supabase) return;
    const nextVal = !item.featured_on_home;
    const { error } = await supabase.from('news').update({ featured_on_home: nextVal }).eq('id', item.id);
    if (error) {
      toastError(error.message);
      return;
    }
    setNews((prev) => prev.map((n) => (n.id === item.id ? { ...n, featured_on_home: nextVal } : n)));
    success(nextVal ? 'Article featured on the homepage.' : 'Article removed from the homepage.');
  };

  const toggleFeaturedVideo = async (item: VideoItem) => {
    const supabase = createClient();
    if (!supabase) return;
    const nextVal = !item.featured_on_home;
    const { error } = await supabase.from('videos').update({ featured_on_home: nextVal }).eq('id', item.id);
    if (error) {
      toastError(error.message);
      return;
    }
    setVideos((prev) => prev.map((v) => (v.id === item.id ? { ...v, featured_on_home: nextVal } : v)));
    success(nextVal ? 'Video featured on the homepage.' : 'Video removed from the homepage.');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Homepage &amp; Hero</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage the homepage hero banner and choose which news articles and YouTube videos are featured on the homepage.
        </p>
      </div>

      {/* Hero Banner Card */}
      <form onSubmit={handleSaveHero} className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-radio-dark">Hero Banner (Carousel Slide #1)</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            When a Hero Image is set, it always appears as Slide #1 of the homepage carousel, followed by your featured news stories.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
            <Input
              value={settings.hero_title}
              onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Badge</label>
            <Input
              value={settings.hero_badge}
              onChange={(e) => setSettings({ ...settings, hero_badge: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
          <Textarea
            rows={2}
            value={settings.hero_subtitle}
            onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Image URL or Upload</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="https://..."
              value={settings.hero_image_url}
              onChange={(e) => setSettings({ ...settings, hero_image_url: e.target.value })}
            />
            <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-50 shrink-0">
              {uploading ? 'Uploading...' : 'Upload Photo'}
              <input type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
            </label>
            {settings.hero_image_url && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setSettings({ ...settings, hero_image_url: '' })}
              >
                Clear
              </Button>
            )}
          </div>
          {settings.hero_image_url && (
            <img
              src={settings.hero_image_url}
              alt="Hero preview"
              className="mt-3 h-48 w-full object-cover rounded-xl border border-gray-200"
            />
          )}
        </div>
        <Button type="submit">Save Hero Banner</Button>
      </form>

      {/* Featured News Selector */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-radio-dark">Featured News on Homepage</h2>
            <p className="text-xs text-gray-500">Check &quot;Show on homepage&quot; to feature an article on the front page.</p>
          </div>
          <Link href="/admin/news" className="btn-primary text-sm px-4 py-2">
            + Manage News
          </Link>
        </div>
        {news.length === 0 ? (
          <p className="text-sm text-gray-500">No news articles in Supabase yet. Add articles in Manage News.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {news.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-gray-100 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="font-semibold text-radio-dark truncate">{item.title}</div>
                    <div className="text-xs text-gray-500">{item.category}</div>
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={item.featured_on_home}
                    onChange={() => toggleFeaturedNews(item)}
                    className="w-4 h-4 accent-radio-red"
                  />
                  Show on homepage
                </label>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Featured Videos Selector */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-radio-dark">Featured Videos on Homepage</h2>
            <p className="text-xs text-gray-500">Select YouTube highlights to appear on the homepage.</p>
          </div>
          <Link href="/admin/videos" className="btn-primary text-sm px-4 py-2">
            + Manage Videos
          </Link>
        </div>
        {videos.length === 0 ? (
          <p className="text-sm text-gray-500">No videos in Supabase yet. Add YouTube links in Videos.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {videos.map((vid) => (
              <div key={vid.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={`https://img.youtube.com/vi/${vid.youtube_id}/default.jpg`}
                    alt={vid.title}
                    className="w-16 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="font-semibold text-radio-dark truncate">{vid.title}</div>
                </div>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={vid.featured_on_home}
                    onChange={() => toggleFeaturedVideo(vid)}
                    className="w-4 h-4 accent-radio-red"
                  />
                  Show on homepage
                </label>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
