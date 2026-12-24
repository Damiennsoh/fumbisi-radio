'use client';

import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import type { PresenterItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

const emptyPresenter = {
  name: '',
  show_name: '',
  bio: '',
  image_url: '',
  sort_order: 1,
};

export default function AdminPresentersPage() {
  const [presenters, setPresenters] = useState<PresenterItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyPresenter);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError, info } = useToast();

  const loadPresenters = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('presenters')
      .select('*')
      .order('sort_order', { ascending: true });
    if (data) setPresenters(data as PresenterItem[]);
  };

  useEffect(() => {
    loadPresenters();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'presenters');
      setForm((prev) => ({ ...prev, image_url: url }));
      info('Photo uploaded. Save the presenter to apply it.');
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
    const { error } = editingId
      ? await supabase.from('presenters').update(form).eq('id', editingId)
      : await supabase.from('presenters').insert([form]);
    setSaving(false);
    if (error) {
      toastError(error.message);
      return;
    }
    success(editingId ? 'Presenter updated!' : 'Presenter added!');
    setForm(emptyPresenter);
    setEditingId(null);
    await loadPresenters();
  };

  const handleEdit = (p: PresenterItem) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      show_name: p.show_name,
      bio: p.bio,
      image_url: p.image_url,
      sort_order: p.sort_order,
    });
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('presenters').delete().eq('id', id);
    if (error) {
      toastError(error.message);
      return;
    }
    success('Presenter deleted.');
    await loadPresenters();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Presenters</h1>
        <p className="text-sm text-gray-600 mt-1">Manage radio hosts, their shows, bios, and photos.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">
          {editingId ? 'Edit Presenter' : 'Add Presenter'}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            placeholder="Presenter Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            placeholder="Show Name"
            value={form.show_name}
            onChange={(e) => setForm({ ...form, show_name: e.target.value })}
            required
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Photo URL"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />
          <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-50 shrink-0">
            {uploading ? 'Uploading...' : 'Upload Photo'}
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        </div>
        <Textarea
          rows={2}
          placeholder="Short bio..."
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Presenter' : 'Add Presenter'}
          </Button>
          {editingId && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setEditingId(null);
                setForm(emptyPresenter);
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {presenters.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No presenters added yet.</p>
        ) : (
          presenters.map((p) => (
            <div key={p.id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-100" />
                )}
                <div>
                  <div className="font-bold text-radio-dark">{p.name}</div>
                  <div className="text-xs text-gray-500">{p.show_name}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => handleEdit(p)} className="p-2 text-gray-600 hover:text-radio-dark">
                  <Pencil size={16} />
                </button>
                <button type="button" onClick={() => handleDelete(p.id)} className="p-2 text-red-600 hover:text-red-800">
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
