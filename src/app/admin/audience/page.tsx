'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Eye,
  FileText,
  Globe2,
  MapPin,
  MonitorSmartphone,
  RefreshCw,
  Repeat,
  Share2,
  Users,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type Period = 7 | 30 | 90;

interface Overview {
  total_views: number;
  unique_visitors: number;
  returning_visitors: number;
  countries: number;
}
interface DayRow {
  day: string;
  views: number;
  visitors: number;
}
interface CountryRow {
  country: string;
  views: number;
  visitors: number;
}
interface PageRow {
  path: string;
  views: number;
  visitors: number;
}
interface DeviceRow {
  device: string;
  views: number;
}
interface SourceRow {
  source: string;
  views: number;
}

const PERIODS: Period[] = [7, 30, 90];

function flag(code: string): string {
  if (!code || !/^[A-Za-z]{2}$/.test(code)) return '🌐';
  return code
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

function fmtDay(value: string): string {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function num(value: number | undefined): string {
  return (value ?? 0).toLocaleString('en-US');
}

export default function AdminAudiencePage() {
  const [period, setPeriod] = useState<Period>(30);
  const [loading, setLoading] = useState(true);
  const [setupNeeded, setSetupNeeded] = useState(false);
  const [live, setLive] = useState(0);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [daily, setDaily] = useState<DayRow[]>([]);
  const [countries, setCountries] = useState<CountryRow[]>([]);
  const [pages, setPages] = useState<PageRow[]>([]);
  const [devices, setDevices] = useState<DeviceRow[]>([]);
  const [sources, setSources] = useState<SourceRow[]>([]);

  const load = useCallback(async (p: Period) => {
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const [ov, dy, co, pg, dv, sc, rt] = await Promise.all([
      supabase.rpc('analytics_overview', { days: p }),
      supabase.rpc('analytics_daily', { days: p }),
      supabase.rpc('analytics_by_country', { days: p, max_rows: 12 }),
      supabase.rpc('analytics_top_pages', { days: p, max_rows: 10 }),
      supabase.rpc('analytics_by_device', { days: p }),
      supabase.rpc('analytics_by_source', { days: p, max_rows: 8 }),
      supabase.rpc('analytics_realtime', { minutes: 5 }),
    ]);

    setSetupNeeded(Boolean(ov.error));
    setOverview((ov.data as Overview[] | null)?.[0] ?? null);
    setDaily((dy.data as DayRow[] | null) ?? []);
    setCountries((co.data as CountryRow[] | null) ?? []);
    setPages((pg.data as PageRow[] | null) ?? []);
    setDevices((dv.data as DeviceRow[] | null) ?? []);
    setSources((sc.data as SourceRow[] | null) ?? []);
    setLive((rt.data as { active_visitors: number }[] | null)?.[0]?.active_visitors ?? 0);
    setLoading(false);
  }, []);

  useEffect(() => {
    setLoading(true);
    void load(period);
  }, [period, load]);

  useEffect(() => {
    const timer = setInterval(async () => {
      const supabase = createClient();
      if (!supabase) return;
      const { data } = await supabase.rpc('analytics_realtime', { minutes: 5 });
      setLive((data as { active_visitors: number }[] | null)?.[0]?.active_visitors ?? 0);
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const maxDaily = Math.max(1, ...daily.map((d) => d.views));
  const labelStep = Math.max(1, Math.ceil(daily.length / 12));
  const maxCountry = Math.max(1, ...countries.map((c) => c.views));
  const maxDevice = Math.max(1, ...devices.map((d) => d.views));
  const maxSource = Math.max(1, ...sources.map((s) => s.views));

  const kpis = [
    { label: 'Page Views', value: num(overview?.total_views), icon: Eye, hint: `Last ${period} days` },
    { label: 'Unique Visitors', value: num(overview?.unique_visitors), icon: Users, hint: 'Distinct devices' },
    { label: 'Returning Visitors', value: num(overview?.returning_visitors), icon: Repeat, hint: 'Visited on 2+ days' },
    { label: 'Countries', value: num(overview?.countries), icon: Globe2, hint: 'Where readers are' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-radio-dark">Audience</h1>
          <p className="text-sm text-gray-600 mt-1">
            Who is visiting the website, where they come from, and what they read.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-gray-200 bg-white overflow-hidden">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3 py-2 text-sm font-medium transition ${
                  period === p ? 'bg-radio-red text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {p}d
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void load(period);
            }}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium border border-gray-200 rounded-lg bg-white hover:bg-gray-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600" />
        </span>
        <div className="text-sm text-emerald-900">
          <span className="font-bold">{num(live)}</span> visitor(s) active in the last 5 minutes
        </div>
      </div>

      {setupNeeded && !loading && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          Analytics is not set up yet. Run <strong>section 9</strong> of{' '}
          <code className="bg-amber-100 px-1 rounded">supabase/schema.sql</code> in the Supabase SQL
          editor to create the <code className="bg-amber-100 px-1 rounded">page_views</code> table
          and aggregation functions.
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200/80"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-700">{k.label}</div>
                  <div className="text-xs text-gray-500">{k.hint}</div>
                </div>
                <Icon size={20} className="text-radio-red" />
              </div>
              <div className="mt-5 text-3xl font-bold text-radio-dark">
                {loading ? '—' : k.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6">
        <h2 className="font-display text-lg font-bold text-radio-dark mb-1">Visits over time</h2>
        <p className="text-xs text-gray-500 mb-5">Page views per day for the last {period} days.</p>
        {daily.length === 0 ? (
          <p className="text-sm text-gray-500">
            {loading ? 'Loading…' : 'No visits recorded yet. They will appear here as people browse the site.'}
          </p>
        ) : (
          <div className="flex items-end gap-1 h-44">
            {daily.map((d, i) => (
              <div key={d.day} className="flex-1 flex flex-col items-center justify-end gap-1 group">
                <div className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100">
                  {d.views}
                </div>
                <div
                  className="w-full max-w-[40px] rounded-t bg-radio-red/80 hover:bg-radio-red transition"
                  style={{ height: `${Math.max(3, (d.views / maxDaily) * 140)}px` }}
                  title={`${fmtDay(d.day)} — ${d.views} views, ${d.visitors} visitors`}
                />
                <div className="text-[9px] text-gray-400 hidden sm:block h-3">
                  {i % labelStep === 0 ? fmtDay(d.day) : ''}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6">
          <h2 className="font-display text-lg font-bold text-radio-dark mb-4 flex items-center gap-2">
            <MapPin size={18} className="text-radio-red" /> Top Countries
          </h2>
          {countries.length === 0 ? (
            <p className="text-sm text-gray-500">{loading ? 'Loading…' : 'No data yet.'}</p>
          ) : (
            <ul className="space-y-3">
              {countries.map((c) => (
                <li key={c.country} className="flex items-center gap-3">
                  <span className="text-lg w-7">{flag(c.country)}</span>
                  <span className="text-sm font-medium text-radio-dark w-16 truncate">{c.country}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-radio-red"
                      style={{ width: `${(c.views / maxCountry) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-600 w-10 text-right">{num(c.views)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6">
          <h2 className="font-display text-lg font-bold text-radio-dark mb-4 flex items-center gap-2">
            <FileText size={18} className="text-radio-red" /> Most Viewed Pages
          </h2>
          {pages.length === 0 ? (
            <p className="text-sm text-gray-500">{loading ? 'Loading…' : 'No data yet.'}</p>
          ) : (
            <ul className="space-y-2.5">
              {pages.map((p) => (
                <li key={p.path} className="flex items-center justify-between gap-3 text-sm">
                  <span className="truncate text-radio-dark" title={p.path}>{p.path}</span>
                  <span className="shrink-0 text-xs font-semibold text-gray-500">
                    {num(p.views)} views
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6">
          <h2 className="font-display text-lg font-bold text-radio-dark mb-4 flex items-center gap-2">
            <MonitorSmartphone size={18} className="text-radio-red" /> Devices
          </h2>
          {devices.length === 0 ? (
            <p className="text-sm text-gray-500">{loading ? 'Loading…' : 'No data yet.'}</p>
          ) : (
            <ul className="space-y-3">
              {devices.map((d) => (
                <li key={d.device} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-radio-dark w-20">{d.device}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-radio-dark/70"
                      style={{ width: `${(d.views / maxDevice) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-600 w-10 text-right">{num(d.views)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6">
          <h2 className="font-display text-lg font-bold text-radio-dark mb-4 flex items-center gap-2">
            <Share2 size={18} className="text-radio-red" /> Traffic Sources
          </h2>
          {sources.length === 0 ? (
            <p className="text-sm text-gray-500">{loading ? 'Loading…' : 'No data yet.'}</p>
          ) : (
            <ul className="space-y-3">
              {sources.map((s) => (
                <li key={s.source} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-radio-dark w-24 truncate" title={s.source}>
                    {s.source}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${(s.views / maxSource) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-600 w-10 text-right">{num(s.views)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 flex items-center gap-1.5">
        <Activity size={13} /> Anonymous, first-party analytics — no personal data or IP addresses are
        stored. Country comes from Vercel&apos;s free request headers.
      </p>
    </div>
  );
}
