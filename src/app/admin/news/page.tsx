'use client';

import { useEffect, useState } from 'react';
import { Pencil, Trash2, X, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import { NEWS_CATEGORIES } from '@/lib/defaults';
import type { NewsArticle } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const emptyArticle = {
  title: '',
  slug: '',
  category: 'Local News',
  excerpt: '',
  content: '',
  image_url: '',
  gallery_images: [] as string[],
  author: 'Station Admin',
  featured_on_home: true,
  published: true,
};

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyArticle);
  const [uploading, setUploading] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [extraImageUrl, setExtraImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  const loadArticles = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false });
    if (data) setArticles(data as NewsArticle[]);
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'news');
      setForm((prev) => ({ ...prev, image_url: url }));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    setStatus('');
    try {
      const urls = await Promise.all(files.map((f) => uploadMediaFile(f, 'news/gallery')));
      setForm((prev) => ({
        ...prev,
        gallery_images: [...prev.gallery_images, ...urls],
      }));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Gallery upload failed');
    } finally {
      setUploadingGallery(false);
    }
  };

  const addExtraImageUrl = () => {
    const trimmed = extraImageUrl.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      gallery_images: [...prev.gallery_images, trimmed],
    }));
    setExtraImageUrl('');
  };

  const removeGalleryImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    setStatus('');

    const payload = {
      ...form,
      slug: form.slug.trim() || slugify(form.title),
      published_at: new Date().toISOString(),
    };

    const { error } = editingId
      ? await supabase.from('news').update(payload).eq('id', editingId)
      : await supabase.from('news').insert([payload]);

    if (error && error.message.includes('gallery_images')) {
      const { gallery_images: _omit, ...fallbackPayload } = payload;
      const retry = editingId
        ? await supabase.from('news').update(fallbackPayload).eq('id', editingId)
        : await supabase.from('news').insert([fallbackPayload]);
      if (retry.error) {
        setStatus(`Error: ${retry.error.message}`);
      } else {
        setForm(emptyArticle);
        setEditingId(null);
        setStatus('Saved (run supabase/schema.sql to enable multi-image gallery_images column).');
        await loadArticles();
      }
    } else if (error) {
      setStatus(`Error: ${error.message}`);
    } else {
      setForm(emptyArticle);
      setEditingId(null);
      setStatus(editingId ? 'Article updated!' : 'Article published!');
      await loadArticles();
    }
    setSaving(false);
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingId(article.id);
    setForm({
      title: article.title,
      slug: article.slug,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content,
      image_url: article.image_url,
      gallery_images: Array.isArray(article.gallery_images) ? article.gallery_images : [],
      author: article.author,
      featured_on_home: article.featured_on_home,
      published: article.published,
    });
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from('news').delete().eq('id', id);
    await loadArticles();
  };

  const toggleFeatured = async (article: NewsArticle) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase
      .from('news')
      .update({ featured_on_home: !article.featured_on_home })
      .eq('id', article.id);
    await loadArticles();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">News &amp; Featured</h1>
        <p className="text-sm text-gray-600 mt-1">
          Publish news articles, edit stories, and toggle which articles are featured on the homepage.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">
          {editingId ? 'Edit Article' : 'New Article'}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            placeholder="Article Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            placeholder="Slug (auto-generated if blank)"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {NEWS_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <Input
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Cover Image URL"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />
          <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-50 shrink-0">
            {uploading ? 'Uploading...' : 'Upload Cover Image'}
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>

        {/* Multiple Vantage-Point Images */}
        <div className="rounded-xl border border-gray-200 p-4 space-y-3 bg-gray-50/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-radio-dark">
                Additional Story Images (Multiple Angles)
              </div>
              <div className="text-xs text-gray-500">
                Upload multiple photos from different vantage points within this news story.
              </div>
            </div>
            <label className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-semibold cursor-pointer hover:bg-gray-50 shrink-0">
              <Plus size={14} /> {uploadingGallery ? 'Uploading...' : 'Upload Multiple Images'}
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleGalleryUpload}
              />
            </label>
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Or paste an additional image URL..."
              value={extraImageUrl}
              onChange={(e) => setExtraImageUrl(e.target.value)}
            />
            <Button type="button" variant="outline" onClick={addExtraImageUrl}>
              Add
            </Button>
          </div>
          {form.gallery_images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {form.gallery_images.map((url, idx) => (
                <div key={`${url}-${idx}`} className="relative group rounded-lg overflow-hidden border border-gray-200 bg-white">
                  <img src={url} alt={`Angle ${idx + 1}`} className="h-24 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(idx)}
                    aria-label="Remove image"
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-radio-red transition"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <Textarea
          rows={2}
          placeholder="Short excerpt..."
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
        />
        <Textarea
          rows={5}
          placeholder="Full article content..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />
        <div className="flex flex-wrap gap-6 text-sm">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured_on_home}
              onChange={(e) => setForm({ ...form, featured_on_home: e.target.checked })}
              className="w-4 h-4 accent-radio-red"
            />
            Show on homepage (Featured)
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="w-4 h-4 accent-radio-red"
            />
            Published
          </label>
        </div>
        {status && <p className="text-sm text-gray-700">{status}</p>}
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Article' : 'Publish Article'}
          </Button>
          {editingId && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setEditingId(null);
                setForm(emptyArticle);
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {articles.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No news articles yet. Create your first article above.</p>
        ) : (
          articles.map((article) => (
            <div key={article.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-radio-dark">{article.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {article.category} • {article.published ? 'Published' : 'Draft'}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <label className="inline-flex items-center gap-1.5 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={article.featured_on_home}
                    onChange={() => toggleFeatured(article)}
                    className="w-4 h-4 accent-radio-red"
                  />
                  Featured
                </label>
                <button
                  type="button"
                  onClick={() => handleEdit(article)}
                  className="p-2 text-gray-600 hover:text-radio-dark"
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(article.id)}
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
