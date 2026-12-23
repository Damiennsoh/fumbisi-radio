'use client';

import { useEffect, useState } from 'react';
import { Pencil, Trash2, X, Plus, Tag, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { uploadMediaFile } from '@/lib/supabase/storage';
import { NEWS_CATEGORIES } from '@/lib/defaults';
import type { NewsArticle, NewsCategory, NewsGalleryImage } from '@/types/database';
import { normalizeGalleryImages, splitParagraphs } from '@/lib/news';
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
  gallery_images: [] as NewsGalleryImage[],
  author: 'Station Admin',
  featured_on_home: true,
  published: true,
};

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyArticle);
  const [uploading, setUploading] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [extraImageUrl, setExtraImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'info' | 'success' | 'error'>('info');

  const flash = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setStatus(message);
    setStatusType(type);
  };

  const loadArticles = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false });
    if (data) setArticles(data as NewsArticle[]);
  };

  const loadCategories = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from('news_categories')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });

    if (!error && data && data.length > 0) {
      setCategories(data as NewsCategory[]);
    } else {
      setCategories(
        NEWS_CATEGORIES.map((name, idx) => ({
          id: `default-${idx}`,
          name,
          slug: slugify(name),
          sort_order: idx + 1,
        }))
      );
    }
  };

  useEffect(() => {
    loadArticles();
    loadCategories();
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
      flash(err instanceof Error ? err.message : 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    flash('');
    try {
      const urls = await Promise.all(files.map((f) => uploadMediaFile(f, 'news/gallery')));
      setForm((prev) => ({
        ...prev,
        gallery_images: [
          ...prev.gallery_images,
          ...urls.map((url) => ({ url, caption: '', position: null })),
        ],
      }));
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Gallery upload failed', 'error');
    } finally {
      setUploadingGallery(false);
    }
  };

  const addExtraImageUrl = () => {
    const trimmed = extraImageUrl.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      gallery_images: [...prev.gallery_images, { url: trimmed, caption: '', position: null }],
    }));
    setExtraImageUrl('');
  };

  const removeGalleryImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.filter((_, i) => i !== index),
    }));
  };

  const updateGalleryField = (index: number, patch: Partial<NewsGalleryImage>) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.map((img, i) =>
        i === index ? { ...img, ...patch } : img
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    flash('');

    const payload = {
      ...form,
      slug: form.slug.trim() || slugify(form.title),
      published_at: new Date().toISOString(),
    };

    const { error } = editingId
      ? await supabase.from('news').update(payload).eq('id', editingId)
      : await supabase.from('news').insert([payload]);

    if (error && error.message.includes('gallery_images')) {
      // The database is missing the gallery_images column. Save the article
      // without the extra images, but surface a loud, actionable error so the
      // admin knows the images and captions were NOT stored.
      const { gallery_images: _omit, ...fallbackPayload } = payload;
      const retry = editingId
        ? await supabase.from('news').update(fallbackPayload).eq('id', editingId)
        : await supabase.from('news').insert([fallbackPayload]);
      if (retry.error) {
        flash(`Error: ${retry.error.message}`, 'error');
      } else {
        setForm(emptyArticle);
        setEditingId(null);
        flash(
          'Not saved: the extra images and their captions were dropped because the database is missing the "gallery_images" column. Run this in the Supabase SQL Editor, then re-add the images: alter table public.news add column if not exists gallery_images jsonb not null default \'[]\'::jsonb;',
          'error'
        );
        await loadArticles();
      }
    } else if (error) {
      flash(`Error: ${error.message}`, 'error');
    } else {
      setForm(emptyArticle);
      setEditingId(null);
      flash(editingId ? 'Article updated!' : 'Article published!', 'success');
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
      gallery_images: normalizeGalleryImages(article.gallery_images),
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

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newCategoryName.trim();
    if (!name) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('news_categories').insert([
      {
        name,
        slug: slugify(name),
        sort_order: categories.length + 1,
      },
    ]);
    if (error) {
      flash(`Category error: ${error.message} (Ensure news_categories table exists from supabase/schema.sql)`, 'error');
      return;
    }
    setNewCategoryName('');
    flash(`Category "${name}" added!`, 'success');
    await loadCategories();
  };

  const handleRenameCategory = async (cat: NewsCategory) => {
    const nextName = editingCatName.trim();
    if (!nextName || nextName === cat.name) {
      setEditingCatId(null);
      return;
    }
    const supabase = createClient();
    if (!supabase) return;

    if (!cat.id.startsWith('default-')) {
      const { error } = await supabase
        .from('news_categories')
        .update({ name: nextName, slug: slugify(nextName) })
        .eq('id', cat.id);
      if (error) {
        flash(`Rename error: ${error.message}`, 'error');
        return;
      }
    }

    // Update all existing news articles using the old category name
    await supabase.from('news').update({ category: nextName }).eq('category', cat.name);
    setEditingCatId(null);
    setEditingCatName('');
    flash(`Category "${cat.name}" renamed to "${nextName}" across all articles.`, 'success');
    await Promise.all([loadCategories(), loadArticles()]);
  };

  const handleDeleteCategory = async (cat: NewsCategory) => {
    const supabase = createClient();
    if (!supabase || cat.id.startsWith('default-')) return;
    const { error } = await supabase.from('news_categories').delete().eq('id', cat.id);
    if (error) {
      flash(`Delete category error: ${error.message}`, 'error');
      return;
    }
    await loadCategories();
  };

  const categoryNames = Array.from(
    new Set([
      ...categories.map((c) => c.name),
      ...(form.category ? [form.category] : []),
    ])
  );

  // Live paragraph count from the article body, used to build the per-image
  // "Appears after paragraph N" placement options.
  const paragraphCount = splitParagraphs(form.content).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">News &amp; Featured</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage news categories, publish articles, upload multiple photos, and toggle homepage featuring.
        </p>
      </div>

      {/* Manage Categories */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <div className="flex items-center gap-2">
          <Tag size={18} className="text-radio-red" />
          <h2 className="font-display text-lg font-bold text-radio-dark">News Categories</h2>
        </div>
        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Add new category (e.g. Agriculture, Education, Health)"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
          <Button type="submit" className="shrink-0">
            <Plus size={16} className="mr-1" /> Add Category
          </Button>
        </form>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
            >
              {editingCatId === cat.id ? (
                <>
                  <input
                    value={editingCatName}
                    onChange={(e) => setEditingCatName(e.target.value)}
                    className="bg-white border border-gray-300 rounded px-2 py-0.5 text-sm w-36"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => void handleRenameCategory(cat)}
                    className="text-emerald-700 hover:text-emerald-900"
                    title="Save category name"
                  >
                    <Check size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCatId(null)}
                    className="text-gray-500 hover:text-gray-700"
                    title="Cancel"
                  >
                    <X size={15} />
                  </button>
                </>
              ) : (
                <>
                  <span className="font-medium text-radio-dark">{cat.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(cat.id);
                      setEditingCatName(cat.name);
                    }}
                    className="text-gray-500 hover:text-radio-dark"
                    title="Rename category"
                  >
                    <Pencil size={13} />
                  </button>
                  {!cat.id.startsWith('default-') && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteCategory(cat)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete category"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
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
            {categoryNames.map((cat) => (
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

        <Textarea
          rows={2}
          placeholder="Short excerpt..."
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
        />
        <Textarea
          rows={8}
          placeholder="Full article content... Separate each paragraph with a blank line so images can be placed between them."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />

        {/* Multiple Vantage-Point Images with captions and mid-article placement */}
        <div className="rounded-xl border border-gray-200 p-4 space-y-3 bg-gray-50/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-radio-dark">
                Additional Story Images (Multiple Angles)
              </div>
              <div className="text-xs text-gray-500">
                Add a caption to each photo and choose where it appears within the story.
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
            <div className="space-y-3 pt-1">
              {form.gallery_images.map((img, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row gap-3 rounded-lg border border-gray-200 bg-white p-3"
                >
                  <div className="relative shrink-0">
                    <img
                      src={img.url}
                      alt={`Story image ${idx + 1}`}
                      className="h-24 w-32 rounded-md object-cover border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(idx)}
                      aria-label="Remove image"
                      className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-radio-red transition"
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <Input
                      placeholder="Caption for this image (optional)"
                      value={img.caption ?? ''}
                      onChange={(e) => updateGalleryField(idx, { caption: e.target.value })}
                    />
                    <label className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="shrink-0 font-medium">Appears after:</span>
                      <select
                        value={
                          img.position === null || img.position === undefined
                            ? ''
                            : String(img.position)
                        }
                        onChange={(e) =>
                          updateGalleryField(idx, {
                            position: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        className="flex-1 h-9 min-w-0 rounded-lg border border-gray-300 bg-white px-2 text-sm"
                      >
                        <option value="">End of article (default)</option>
                        <option value="0">Top — right under the headline image</option>
                        {Array.from({ length: paragraphCount }, (_, i) => (
                          <option key={i + 1} value={String(i + 1)}>
                            After paragraph {i + 1}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
          {form.gallery_images.length > 0 && paragraphCount === 0 && (
            <p className="text-xs text-amber-700">
              Tip: write the article content above (with a blank line between paragraphs) to unlock
              mid-article placement options.
            </p>
          )}
        </div>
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
        {status && (
          <p
            className={`text-sm ${
              statusType === 'error'
                ? 'text-red-600 font-medium'
                : statusType === 'success'
                ? 'text-emerald-700 font-medium'
                : 'text-gray-700'
            }`}
          >
            {status}
          </p>
        )}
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
