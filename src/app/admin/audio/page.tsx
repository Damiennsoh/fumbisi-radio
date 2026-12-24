'use client';

import { useEffect, useState } from 'react';
import { Archive, ArchiveRestore, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import type { AudioItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

export default function AdminAudioPage() {
  const [audios, setAudios] = useState<AudioItem[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Show Highlight');
  const [audioUrl, setAudioUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError, info } = useToast();

  const loadAudios = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('audios')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setAudios(data as AudioItem[]);
  };

  useEffect(() => {
    loadAudios();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'audio');
      setAudioUrl(url);
      info('Audio file uploaded! Click "Publish Audio" to save.');
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    const { error } = await supabase.from('audios').insert([
      {
        title,
        category,
        audio_url: audioUrl,
        duration,
        description,
      },
    ]);
    if (error) {
      toastError(error.message);
    } else {
      setTitle('');
      setAudioUrl('');
      setDuration('');
      setDescription('');
      success('Audio published!');
      await loadAudios();
    }
    setSaving(false);
  };

  const toggleArchive = async (a: AudioItem) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from('audios')
      .update({ is_archived: !a.is_archived })
      .eq('id', a.id);
    if (error) {
      toastError(`Error: ${error.message} (Run supabase/schema.sql to enable archiving)`);
      return;
    }
    success(a.is_archived ? 'Audio restored to the public site.' : 'Audio archived and hidden from the public site.');
    await loadAudios();
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('audios').delete().eq('id', id);
    if (error) {
      toastError(error.message);
      return;
    }
    success('Audio clip deleted.');
    await loadAudios();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Audio &amp; Podcasts</h1>
        <p className="text-sm text-gray-600 mt-1">
          Upload recorded radio shows, interviews, and podcasts, or archive/remove older episodes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">Upload Audio Clip</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            placeholder="Category (e.g. Show Highlight, News)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <Input
            placeholder="Duration (e.g. 05:30)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Audio File URL (.mp3, .wav, .m4a)"
            value={audioUrl}
            onChange={(e) => setAudioUrl(e.target.value)}
            required
          />
          <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-50 shrink-0">
            {uploading ? 'Uploading...' : 'Upload Audio'}
            <input type="file" accept="audio/*" className="hidden" onChange={handleUpload} />
          </label>
        </div>
        <Textarea
          rows={2}
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button type="submit" disabled={saving}>
          {saving ? 'Publishing...' : 'Publish Audio'}
        </Button>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {audios.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No audio clips uploaded yet.</p>
        ) : (
          audios.map((a) => (
            <div key={a.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-bold text-radio-dark">{a.title}</div>
                  {a.is_archived && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                      Archived
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 mb-2">
                  {a.category} {a.duration ? `• ${a.duration}` : ''}
                </div>
                {a.audio_url && <audio controls src={a.audio_url} className="w-full max-w-md h-9" />}
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => toggleArchive(a)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50"
                  title={a.is_archived ? 'Restore to public site' : 'Archive (hide from public site)'}
                >
                  {a.is_archived ? <ArchiveRestore size={14} /> : <Archive size={14} />}
                  {a.is_archived ? 'Unarchive' : 'Archive'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(a.id)}
                  className="p-2 text-red-600 hover:text-red-800"
                  title="Delete permanently"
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
