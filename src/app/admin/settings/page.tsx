'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import { DEFAULT_SITE_SETTINGS } from '@/lib/defaults';
import type { SiteSettings } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
      if (data) setForm({ ...DEFAULT_SITE_SETTINGS, ...data });
      setLoading(false);
    };
    load();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatus('');
    try {
      const url = await uploadMediaFile(file, 'hero');
      setForm((prev) => ({ ...prev, hero_image_url: url }));
      setStatus('Hero image uploaded. Click "Save Changes" to publish.');
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus('');
    const supabase = createClient();
    if (!supabase) {
      setStatus('Supabase is not configured.');
      setSaving(false);
      return;
    }
    const { error } = await supabase
      .from('site_settings')
      .upsert({ ...form, id: 1, updated_at: new Date().toISOString() });
    if (error && error.message.includes('live_stream_url')) {
      const { live_stream_url: _omit, ...rest } = form;
      const retry = await supabase
        .from('site_settings')
        .upsert({ ...rest, id: 1, updated_at: new Date().toISOString() });
      setStatus(
        retry.error
          ? `Error: ${retry.error.message}`
          : 'Settings saved! (Run supabase/schema.sql to enable the live_stream_url column.)'
      );
    } else if (error) {
      setStatus(`Error: ${error.message}`);
    } else {
      setStatus('Settings saved successfully! Refresh the public site to see updates.');
    }
    setSaving(false);
  };

  if (loading) return <div className="text-gray-500">Loading site settings...</div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Site &amp; Footer Settings</h1>
        <p className="text-sm text-gray-600 mt-1">
          Update station branding, hero text, footer content, contact info, and social links without touching code.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 md:p-8 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Station Name</label>
            <Input
              value={form.station_name}
              onChange={(e) => setForm({ ...form, station_name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
            <Input
              value={form.station_frequency}
              onChange={(e) => setForm({ ...form, station_frequency: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Station Tagline</label>
          <Input
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          />
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Badge Text</label>
          <Input
            value={form.hero_badge}
            onChange={(e) => setForm({ ...form, hero_badge: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
          <Input
            value={form.hero_title}
            onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
          <Textarea
            rows={3}
            value={form.hero_subtitle}
            onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Image URL</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="https://... or upload an image below"
              value={form.hero_image_url}
              onChange={(e) => setForm({ ...form, hero_image_url: e.target.value })}
            />
            <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-50 shrink-0">
              {uploading ? 'Uploading...' : 'Upload Image'}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
          {form.hero_image_url && (
            <img
              src={form.hero_image_url}
              alt="Hero preview"
              className="mt-3 h-36 w-full object-cover rounded-lg border border-gray-200"
            />
          )}
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Footer Description</label>
          <Textarea
            rows={3}
            value={form.footer_description}
            onChange={(e) => setForm({ ...form, footer_description: e.target.value })}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
            <Input
              type="email"
              value={form.contact_email}
              onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
            <Input
              value={form.contact_phone}
              onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address / Location</label>
          <Textarea
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
            <Input
              placeholder="https://facebook.com/..."
              value={form.facebook_url}
              onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">X / Twitter URL</label>
            <Input
              placeholder="https://x.com/..."
              value={form.twitter_url}
              onChange={(e) => setForm({ ...form, twitter_url: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">YouTube Channel URL</label>
            <Input
              placeholder="https://youtube.com/..."
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Live Radio Stream URL (Optional — Icecast / Zeno.fm / Shoutcast MP3/AAC stream)
          </label>
          <Input
            placeholder="https://stream.zeno.fm/..."
            value={form.live_stream_url || ''}
            onChange={(e) => setForm({ ...form, live_stream_url: e.target.value })}
          />
          <p className="text-xs text-gray-500 mt-1">
            When set, clicking &quot;Listen Live&quot; in the navbar streams real-time audio. When blank, it falls back to your latest Audio &amp; Podcasts broadcast.
          </p>
        </div>

        {status && (
          <p className="text-sm bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-700">
            {status}
          </p>
        )}

        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </form>
    </div>
  );
}
