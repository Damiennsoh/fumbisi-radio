'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Newspaper,
  CalendarDays,
  Headphones,
  Mail,
  ArrowUpRight,
  Settings,
  Star,
  Video,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface Stats {
  newsCount: number;
  featuredNewsCount: number;
  programsCount: number;
  mediaCount: number;
  messagesCount: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    newsCount: 0,
    featuredNewsCount: 0,
    programsCount: 0,
    mediaCount: 0,
    messagesCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      const [newsRes, featRes, progRes, vidRes, audRes, msgRes] = await Promise.all([
        supabase.from('news').select('id', { count: 'exact', head: true }),
        supabase.from('news').select('id', { count: 'exact', head: true }).eq('featured_on_home', true),
        supabase.from('programs').select('id', { count: 'exact', head: true }),
        supabase.from('videos').select('id', { count: 'exact', head: true }),
        supabase.from('audios').select('id', { count: 'exact', head: true }),
        supabase.from('messages').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        newsCount: newsRes.count ?? 0,
        featuredNewsCount: featRes.count ?? 0,
        programsCount: progRes.count ?? 0,
        mediaCount: (vidRes.count ?? 0) + (audRes.count ?? 0),
        messagesCount: msgRes.count ?? 0,
      });
      setLoading(false);
    };
    loadStats();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">
          A current overview of news, schedules, media archives, and incoming messages.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200/80 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-gray-700">News Articles</div>
              <div className="text-xs text-gray-500">{stats.featuredNewsCount} featured on homepage</div>
            </div>
            <Newspaper size={20} className="text-radio-red" />
          </div>
          <div className="mt-6 flex items-baseline justify-between">
            <div className="text-3xl font-bold text-radio-dark">{loading ? '—' : stats.newsCount}</div>
            <Link href="/admin/news" className="text-xs font-semibold text-radio-red hover:underline inline-flex items-center gap-1">
              Manage news <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200/80 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-gray-700">Scheduled Shows</div>
              <div className="text-xs text-gray-500">Weekly program lineup</div>
            </div>
            <CalendarDays size={20} className="text-radio-red" />
          </div>
          <div className="mt-6 flex items-baseline justify-between">
            <div className="text-3xl font-bold text-radio-dark">{loading ? '—' : stats.programsCount}</div>
            <Link href="/admin/schedule" className="text-xs font-semibold text-radio-red hover:underline inline-flex items-center gap-1">
              Edit schedule <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200/80 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-gray-700">Audio &amp; Videos</div>
              <div className="text-xs text-gray-500">Uploaded clips &amp; YouTube links</div>
            </div>
            <Headphones size={20} className="text-radio-red" />
          </div>
          <div className="mt-6 flex items-baseline justify-between">
            <div className="text-3xl font-bold text-radio-dark">{loading ? '—' : stats.mediaCount}</div>
            <Link href="/admin/videos" className="text-xs font-semibold text-radio-red hover:underline inline-flex items-center gap-1">
              Manage media <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200/80 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-gray-700">Messages Received</div>
              <div className="text-xs text-gray-500">Contact &amp; ad inquiries</div>
            </div>
            <Mail size={20} className="text-radio-red" />
          </div>
          <div className="mt-6 flex items-baseline justify-between">
            <div className="text-3xl font-bold text-radio-dark">{loading ? '—' : stats.messagesCount}</div>
            <Link href="/admin/messages" className="text-xs font-semibold text-radio-red hover:underline inline-flex items-center gap-1">
              Open messages <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200/80 p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-radio-dark mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/admin/homepage"
            className="p-4 rounded-xl border border-gray-200 hover:border-radio-red transition flex items-start gap-3"
          >
            <Star size={20} className="text-radio-red shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-radio-dark text-sm">Homepage &amp; Hero</div>
              <div className="text-xs text-gray-500">Update hero image, headline, and featured items</div>
            </div>
          </Link>
          <Link
            href="/admin/settings"
            className="p-4 rounded-xl border border-gray-200 hover:border-radio-red transition flex items-start gap-3"
          >
            <Settings size={20} className="text-radio-red shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-radio-dark text-sm">Site &amp; Footer Settings</div>
              <div className="text-xs text-gray-500">Edit email, phone, location, footer text &amp; socials</div>
            </div>
          </Link>
          <Link
            href="/admin/videos"
            className="p-4 rounded-xl border border-gray-200 hover:border-radio-red transition flex items-start gap-3"
          >
            <Video size={20} className="text-radio-red shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-radio-dark text-sm">Add YouTube Video</div>
              <div className="text-xs text-gray-500">Embed YouTube highlights on the homepage &amp; gallery</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
