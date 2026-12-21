import Link from 'next/link';
import { Radio, Play, Clock, Headphones } from 'lucide-react';
import type { ProgramItem, SiteSettings } from '@/types/database';

export function Hero({
  settings,
  programs = [],
}: {
  settings: SiteSettings;
  programs?: ProgramItem[];
}) {
  const hasHeroImage = Boolean(settings.hero_image_url);
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysShows = programs.filter((p) => p.day_of_week === todayName);
  const spotlightShows = (todaysShows.length > 0 ? todaysShows : programs).slice(0, 3);

  return (
    <section className="relative bg-gradient-to-br from-radio-dark via-radio-slate to-radio-dark text-white overflow-hidden">
      {hasHeroImage ? (
        <>
          <img
            src={settings.hero_image_url}
            alt={settings.hero_title}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-radio-dark/95 via-radio-dark/80 to-radio-dark/60" />
        </>
      ) : (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)',
            backgroundSize: '40px 40px',
          }}
        />
      )}

      <div className="container-custom relative py-20 md:py-28 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 bg-radio-red/20 text-radio-red px-4 py-1 rounded-full text-sm font-semibold border border-radio-red/30">
              <Radio size={16} /> {settings.hero_badge}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            {settings.hero_title}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
            {settings.hero_subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/schedule" className="btn-primary flex items-center gap-2">
              <Play size={20} /> View Today&apos;s Schedule
            </Link>
            <Link
              href="/audio"
              className="bg-white/10 backdrop-blur border-2 border-white/20 text-white hover:bg-white hover:text-radio-dark font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Headphones size={20} /> Audio &amp; Podcasts
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="text-xs uppercase tracking-wider text-radio-red font-semibold">
                  On Air • {settings.station_frequency}
                </div>
                <div className="font-display text-lg font-bold text-white mt-0.5">
                  {todaysShows.length > 0 ? `${todayName}'s Lineup` : 'Station Highlights'}
                </div>
              </div>
              <span className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-200">
                ...Zurugaluu!
              </span>
            </div>

            {spotlightShows.length > 0 ? (
              <div className="space-y-3">
                {spotlightShows.map((show) => (
                  <div
                    key={show.id}
                    className="flex items-center justify-between gap-3 bg-black/20 rounded-xl p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-white truncate">{show.title}</div>
                      <div className="text-xs text-gray-300">with {show.presenter}</div>
                    </div>
                    <div className="text-xs font-semibold text-radio-red shrink-0 flex items-center gap-1">
                      <Clock size={12} /> {show.start_time}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-300 leading-relaxed">
                Tune in to <strong className="text-white">{settings.station_frequency}</strong> across
                Builsa South for daily news, community dialogue, agriculture updates, and culture.
              </p>
            )}

            <div className="pt-1 flex items-center justify-between text-xs text-gray-300">
              <span className="truncate">{settings.address}</span>
              <Link href="/news" className="text-white font-semibold hover:text-radio-red shrink-0 ml-3">
                Latest News →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
