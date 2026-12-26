'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Radio,
  Play,
  Clock,
  Headphones,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import type { NewsArticle, ProgramItem, SiteSettings } from '@/types/database';

interface HeroSlide {
  id: string;
  kind: 'banner' | 'news';
  imageUrl: string;
  badge?: string;
  title: string;
  subtitle: string;
  href?: string;
}

export function Hero({
  settings,
  programs = [],
  headlineArticles = [],
}: {
  settings: SiteSettings;
  programs?: ProgramItem[];
  headlineArticles?: NewsArticle[];
}) {
  const fallbackHero = settings.hero_image_url || '/images/hero-fumbisi.jpg';
  const slides: HeroSlide[] = [];

  if (settings.hero_image_url) {
    slides.push({
      id: 'station-hero-banner',
      kind: 'banner',
      imageUrl: settings.hero_image_url,
      title: settings.hero_title,
      subtitle: settings.hero_subtitle,
    });
  }

  for (const article of headlineArticles.slice(0, 5)) {
    slides.push({
      id: article.id,
      kind: 'news',
      imageUrl: article.image_url || fallbackHero,
      badge: article.category,
      title: article.title,
      subtitle: article.excerpt || '',
      href: `/news/${article.slug}`,
    });
  }

  if (slides.length === 0) {
    slides.push({
      id: 'default-hero-banner',
      kind: 'banner',
      imageUrl: fallbackHero,
      title: settings.hero_title,
      subtitle: settings.hero_subtitle,
    });
  }

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIndex = activeIndex % slides.length;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  const prevSlide = () => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) nextSlide();
    else prevSlide();
  };

  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysShows = programs.filter((p) => p.day_of_week === todayName);
  const spotlightShows = (todaysShows.length > 0 ? todaysShows : programs).slice(0, 3);

  return (
    <section
      className="relative bg-radio-dark text-white overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Station Highlights and Featured News"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
      }}
    >
      {/* Background Slide Images */}
      {slides.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.imageUrl}
          alt={slide.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            idx === safeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/15" />

      <div className="container-custom relative py-16 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left: Active Slide (Banner or Clickable News Headliner) */}
        <div className="lg:col-span-7 space-y-6" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 bg-radio-red/20 text-radio-red px-4 py-1 rounded-full text-xs md:text-sm font-semibold border border-radio-red/30">
              <Radio size={15} /> {settings.hero_badge}
            </span>
            {activeSlide.badge && (
              <span className="inline-flex items-center bg-white/15 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {activeSlide.badge}
              </span>
            )}
          </div>

          {activeSlide.kind === 'news' && activeSlide.href ? (
            <Link href={activeSlide.href} className="group block space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight group-hover:text-amber-300 transition">
                {activeSlide.title}
              </h1>
              {activeSlide.subtitle && (
                <p className="text-base md:text-lg text-gray-200 leading-relaxed max-w-2xl line-clamp-3">
                  {activeSlide.subtitle}
                </p>
              )}
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 group-hover:underline">
                Read Full Story <ArrowRight size={16} />
              </span>
            </Link>
          ) : (
            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                {activeSlide.title}
              </h1>
              {activeSlide.subtitle && (
                <p className="text-base md:text-xl text-gray-200 leading-relaxed max-w-2xl">
                  {activeSlide.subtitle}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/schedule" className="btn-primary flex items-center gap-2">
              <Play size={18} /> View Today&apos;s Schedule
            </Link>
            <Link
              href="/audio"
              className="bg-white/10 backdrop-blur border-2 border-white/20 text-white hover:bg-white hover:text-radio-dark font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Headphones size={18} /> Audio &amp; Podcasts
            </Link>
          </div>

          {/* Carousel Controls */}
          {slides.length > 1 && (
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-radio-red flex items-center justify-center transition"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-radio-red flex items-center justify-center transition"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === safeIndex ? 'w-8 bg-radio-red' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: On Air Lineup Card */}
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
