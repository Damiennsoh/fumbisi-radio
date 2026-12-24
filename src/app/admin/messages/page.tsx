'use client';

import { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useToast } from '@/components/ui/toast';
import type { ContactMessage } from '@/types/database';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const loadMessages = async () => {
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setMessages(data as ContactMessage[]);
    setLoading(false);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const toggleRead = async (m: ContactMessage) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('messages').update({ is_read: !m.is_read }).eq('id', m.id);
    if (error) {
      toastError(error.message);
      return;
    }
    success(m.is_read ? 'Marked as unread.' : 'Marked as read.');
    await loadMessages();
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) {
      toastError(error.message);
      return;
    }
    success('Message deleted.');
    await loadMessages();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Messages</h1>
        <p className="text-sm text-gray-600 mt-1">
          Incoming listener messages and advertising inquiries from the website.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No messages received yet.</p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-radio-dark">{m.name}</span>
                  <span className="text-xs text-gray-500">&lt;{m.email}&gt;</span>
                  {!m.is_read && (
                    <span className="text-[11px] bg-radio-red/10 text-radio-red font-semibold px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </div>
                {m.subject && <div className="text-sm font-semibold text-gray-800">{m.subject}</div>}
                <p className="text-sm text-gray-600 whitespace-pre-line">{m.message}</p>
                <div className="text-xs text-gray-400">
                  {new Date(m.created_at).toLocaleString()}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleRead(m)}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50"
                >
                  <Check size={14} /> {m.is_read ? 'Read' : 'Mark read'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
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
