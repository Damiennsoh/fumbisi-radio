'use client';

import { useEffect, useState } from 'react';
import { Archive, ArchiveRestore, Pencil, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import { extractYouTubeId } from '@/lib/defaults';
import type { VideoItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { success, error: toastError, info } = useToast();
  const [saving, setSaving] = useState(false);
  const [fetchingMeta, setFetchingMeta] = useState(false);

  const loadVideos = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data, error: loadError } = await supabase.from('videos').select('*').order('created_at', { ascending: false });
    if (loadError) toastError(loadError.message);
    if (data) setVideos(data as VideoItem[]);
  };

  useEffect(() => { void loadVideos(); }, []);

  const resetForm = () => {
    setTitle(''); setVideoUrl(''); setThumbnailUrl(''); setDescription('');
    setFeatured(true); setEditingId(null);
  };

  const handleVideoUrlChange = async (nextUrl: string) => {
    setVideoUrl(nextUrl);
    const youtubeId = extractYouTubeId(nextUrl);
    if (!youtubeId) return;

    if (!thumbnailUrl) {
      setThumbnailUrl(`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`);
    }

    setFetchingMeta(true);
    try {
      const res = await fetch(`/api/youtube-meta?url=${encodeURIComponent(nextUrl)}`);
      if (res.ok) {
        const meta = (await res.json()) as { title?: string; thumbnailUrl?: string };
        if (meta.title && !title.trim()) {
          setTitle(meta.title);
        }
        if (meta.thumbnailUrl && !thumbnailUrl.trim()) {
          setThumbnailUrl(meta.thumbnailUrl);
        }
      }
    } catch {
      // Ignore network errors; user can still enter title manually
    } finally {
      setFetchingMeta(false);
    }
  };

  const handleThumbnail = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      setThumbnailUrl(await uploadMediaFile(file, 'videos'));
      info('Thumbnail uploaded.');
    } catch (uploadError) {
      toastError(uploadError instanceof Error ? uploadError.message : 'Thumbnail upload failed.');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    let parsedUrl: URL;
    try { parsedUrl = new URL(videoUrl); } catch { toastError('Enter a valid hosted video URL.'); return; }
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) { toastError('Video links must use HTTP or HTTPS.'); return; }
    const supabase = createClient();
    if (!supabase) { toastError('Supabase is not configured.'); return; }
    setSaving(true);
    const youtubeId = extractYouTubeId(videoUrl);
    const record = {
      title: title.trim(),
      youtube_url: youtubeId ? videoUrl.trim() : '',
      youtube_id: youtubeId,
      video_url: videoUrl.trim(),
      thumbnail_url: thumbnailUrl.trim(),
      description: description.trim(),
      featured_on_home: featured,
      is_placeholder: false,
    };
    const result = editingId
      ? await supabase.from('videos').update(record).eq('id', editingId)
      : await supabase.from('videos').insert(record);
    if (result.error) {
      toastError(result.error.message);
    } else {
      resetForm();
      success(editingId ? 'Video updated!' : 'Video added!');
      await loadVideos();
    }
    setSaving(false);
  };

  const startEdit = (video: VideoItem) => {
    setEditingId(video.id); setTitle(video.title); setVideoUrl(video.video_url || video.youtube_url);
    setThumbnailUrl(video.thumbnail_url || ''); setDescription(video.description || '');
    setFeatured(video.featured_on_home);
  };

  const toggleFeatured = async (video: VideoItem) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error: updateError } = await supabase.from('videos').update({ featured_on_home: !video.featured_on_home }).eq('id', video.id);
    if (updateError) {
      toastError(updateError.message);
    } else {
      success(video.featured_on_home ? 'Video removed from the homepage.' : 'Video featured on the homepage.');
      await loadVideos();
    }
  };

  const toggleArchive = async (video: VideoItem) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error: updateError } = await supabase
      .from('videos')
      .update({ is_archived: !video.is_archived })
      .eq('id', video.id);
    if (updateError) {
      toastError(`${updateError.message} (Run supabase/schema.sql to enable archiving)`);
    } else {
      success(video.is_archived ? 'Video restored to the public site.' : 'Video archived and hidden from the public site.');
      await loadVideos();
    }
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error: deleteError } = await supabase.from('videos').delete().eq('id', id);
    if (deleteError) {
      toastError(deleteError.message);
    } else {
      success('Video deleted.');
      await loadVideos();
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Video highlights</h1>
        <p className="text-sm text-gray-600 mt-1">Manage hosted video links and uploaded thumbnails. Videos open on their original platform; no video files are stored here.</p>
      </header>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">{editingId ? 'Edit video' : 'Add hosted video'}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="space-y-1 text-sm font-medium">Title<Input placeholder="Video title" value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={160} /></label>
          <label className="space-y-1 text-sm font-medium">
            Hosted video URL
            <Input
              placeholder="Paste YouTube or hosted video URL..."
              type="url"
              value={videoUrl}
              onChange={(event) => void handleVideoUrlChange(event.target.value)}
              required
            />
            {fetchingMeta && (
              <span className="block text-xs text-gray-500">
                Fetching YouTube title &amp; thumbnail...
              </span>
            )}
          </label>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 items-end">
          <label className="space-y-1 text-sm font-medium">Thumbnail URL<Input placeholder="https://..." type="url" value={thumbnailUrl} onChange={(event) => setThumbnailUrl(event.target.value)} /></label>
          <label className="space-y-1 text-sm font-medium">Upload thumbnail<input type="file" accept="image/*" onChange={handleThumbnail} className="block w-full text-sm" /></label>
        </div>
        {thumbnailUrl && <img src={thumbnailUrl} alt="Video thumbnail preview" className="h-36 w-64 rounded-lg object-cover" />}
        <label className="block space-y-1 text-sm font-medium">Description<Textarea rows={2} placeholder="Short description (optional)" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={500} /></label>
        <label className="inline-flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} className="w-4 h-4 accent-radio-red" />Feature on homepage</label>
        <div className="flex gap-3"><Button type="submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Save changes' : 'Add video'}</Button>{editingId && <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>}</div>
      </form>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {videos.length === 0 ? <p className="p-6 text-sm text-gray-500">No video records yet.</p> : videos.map((video) => (
          <div key={video.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <img src={video.thumbnail_url || (video.youtube_id ? `https://img.youtube.com/vi/${video.youtube_id}/default.jpg` : '/placeholder.svg?height=56&width=80')} alt={`${video.title} thumbnail`} className="w-20 h-14 rounded-lg object-cover shrink-0" />
              <div className="min-w-0">
                <div className="font-bold text-radio-dark truncate flex items-center gap-2">
                  <span className="truncate">{video.title}</span>
                  {video.is_placeholder && <span className="text-xs text-amber-700">Placeholder</span>}
                  {video.is_archived && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                      Archived
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 truncate">{video.video_url || video.youtube_url}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <label className="inline-flex items-center gap-1.5 text-sm cursor-pointer"><input type="checkbox" checked={video.featured_on_home} onChange={() => void toggleFeatured(video)} className="w-4 h-4 accent-radio-red" />Homepage</label>
              <button
                type="button"
                onClick={() => void toggleArchive(video)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50"
                title={video.is_archived ? 'Restore to public site' : 'Archive (hide from public site)'}
              >
                {video.is_archived ? <ArchiveRestore size={14} /> : <Archive size={14} />}
                {video.is_archived ? 'Unarchive' : 'Archive'}
              </button>
              <button type="button" onClick={() => startEdit(video)} className="p-2 text-gray-600 hover:text-radio-dark" aria-label={`Edit ${video.title}`}><Pencil size={16} /></button>
              <button type="button" onClick={() => void handleDelete(video.id)} className="p-2 text-red-600 hover:text-red-800" aria-label={`Delete ${video.title}`}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
