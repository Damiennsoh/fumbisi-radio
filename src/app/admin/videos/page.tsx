'use client';

import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { extractYouTubeId } from '@/lib/defaults';
import type { VideoItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [title, setTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadVideos = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setVideos(data as VideoItem[]);
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const youtubeId = extractYouTubeId(youtubeUrl);
    if (!youtubeId) {
      setError('Please enter a valid YouTube URL or 11-character video ID.');
      return;
    }

    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    const { error: insertError } = await supabase.from('videos').insert([
      {
        title,
        youtube_url: youtubeUrl,
        youtube_id: youtubeId,
        description,
        featured_on_home: featured,
      },
    ]);
    if (insertError) {
      setError(insertError.message);
    } else {
      setTitle('');
      setYoutubeUrl('');
      setDescription('');
      await loadVideos();
    }
    setSaving(false);
  };

  const toggleFeatured = async (v: VideoItem) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase
      .from('videos')
      .update({ featured_on_home: !v.featured_on_home })
      .eq('id', v.id);
    await loadVideos();
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from('videos').delete().eq('id', id);
    await loadVideos();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Videos (YouTube)</h1>
        <p className="text-sm text-gray-600 mt-1">
          Embed YouTube videos and select which highlights appear on the homepage.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">Add YouTube Video</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            placeholder="Video Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            placeholder="YouTube URL (e.g. https://youtu.be/...)"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            required
          />
        </div>
        <Textarea
          rows={2}
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="w-4 h-4 accent-radio-red"
          />
          Feature on Homepage
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <Button type="submit" disabled={saving}>
            {saving ? 'Adding...' : 'Add Video'}
          </Button>
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {videos.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No YouTube videos added yet.</p>
        ) : (
          videos.map((v) => (
            <div key={v.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={`https://img.youtube.com/vi/${v.youtube_id}/default.jpg`}
                  alt={v.title}
                  className="w-20 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-bold text-radio-dark truncate">{v.title}</div>
                  <div className="text-xs text-gray-500 truncate">{v.youtube_url}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <label className="inline-flex items-center gap-1.5 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={v.featured_on_home}
                    onChange={() => toggleFeatured(v)}
                    className="w-4 h-4 accent-radio-red"
                  />
                  Homepage
                </label>
                <button
                  type="button"
                  onClick={() => handleDelete(v.id)}
                  className="p-2 text-red-600 hover:text-red-800"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
