'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, MessageSquare, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useToast } from '@/components/ui/toast';

interface AdminComment {
  id: string;
  name: string;
  body: string;
  created_at: string;
  news_id: string;
  news: { title: string; slug: string } | null;
}

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const loadComments = async () => {
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('comments')
      .select('id, name, body, created_at, news_id, news(title, slug)')
      .order('created_at', { ascending: false });
    if (error) toastError(error.message);
    setComments((data as unknown as AdminComment[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('comments').delete().eq('id', id);
    if (error) {
      toastError(error.message);
      return;
    }
    success('Comment deleted.');
    await loadComments();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Comments</h1>
        <p className="text-sm text-gray-600 mt-1">
          Reader comments appear on stories instantly. Delete anything that breaks the station&apos;s
          guidelines.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No comments posted yet.</p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-radio-dark">{c.name}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(c.created_at).toLocaleString()}
                  </span>
                </div>
                {c.news && (
                  <Link
                    href={`/news/${c.news.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-medium text-radio-red hover:underline"
                  >
                    <MessageSquare size={12} /> {c.news.title}
                    <ExternalLink size={11} />
                  </Link>
                )}
                <p className="text-sm text-gray-700 whitespace-pre-line break-words">{c.body}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(c.id)}
                className="inline-flex items-center gap-1.5 shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-200"
                title="Delete comment"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
