'use client';

import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useToast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import type { Comment } from '@/types/database';

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr${hours > 1 ? 's' : ''} ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function CommentSection({
  newsId,
  initialComments,
}: {
  newsId: string;
  initialComments: Comment[];
}) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { success, error: toastError } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;

    const trimmedBody = body.trim();
    const trimmedName = name.trim() || 'Anonymous';
    if (trimmedBody.length < 2) {
      toastError('Please write a comment before posting.');
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      toastError('Comments are unavailable right now.');
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase
      .from('comments')
      .insert([{ news_id: newsId, name: trimmedName, body: trimmedBody }])
      .select()
      .single();
    setSubmitting(false);

    if (error || !data) {
      toastError(error?.message || 'Could not post your comment. Please try again.');
      return;
    }

    setComments((prev) => [...prev, data as Comment]);
    setBody('');
    success('Your comment has been posted.');
  };

  return (
    <section id="comments" className="mt-12 pt-8 border-t border-gray-200">
      <h2 className="font-display text-2xl font-bold text-radio-dark mb-1 flex items-center gap-2">
        <MessageCircle size={22} className="text-radio-red" /> Comments
        <span className="text-base font-semibold text-gray-400">({comments.length})</span>
      </h2>
      <p className="text-sm text-gray-500 mb-6">Share your thoughts on this story.</p>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3 mb-8"
      >
        <Input
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
        />
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <Textarea
          placeholder="Write a comment..."
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          required
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{body.length}/2000</span>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Posting...' : (
              <span className="inline-flex items-center gap-2">
                <Send size={16} /> Post Comment
              </span>
            )}
          </Button>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="text-sm text-gray-500">No comments yet. Be the first to comment.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="bg-radio-light rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-radio-dark text-sm">{c.name}</span>
                <span className="text-xs text-gray-400">{timeAgo(c.created_at)}</span>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-line break-words">{c.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
